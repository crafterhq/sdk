import { HttpClient } from '../core/http';
import { EventEmitter } from '../core/events';
import {
  CreateTicketDto,
  ReplyTicketDto,
  Ticket,
  TicketAttachment,
  TicketAttachmentRef,
  TicketCategory,
} from '../types';
import { toLexical } from '../utils/lexical';

/** Backend limits (#686): images (PNG, JPG, WEBP) or PDF, up to 10 MB each, at most 5 per message */
export const TICKET_ATTACHMENT_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'] as const;
export const TICKET_ATTACHMENT_MAX_BYTES = 10 * 1024 * 1024;
export const TICKET_ATTACHMENTS_MAX = 5;

/** `[{ id }]` for the API: the backend rejects any other key it does not expect */
export function toAttachmentRefs(attachments?: TicketAttachmentRef[]): { id: string }[] | undefined {
  if (!attachments || attachments.length === 0) return undefined;
  return attachments.map((item) => ({ id: typeof item === 'string' ? item : item.id }));
}

export class TicketsModule {
  constructor(
    private http: HttpClient,
    private events: EventEmitter
  ) {}

  /**
   * List all tickets for current user.
   * GET /v2/tickets
   */
  public async list(): Promise<Ticket[]> {
    return this.http.get<Ticket[]>('/v2/tickets');
  }

  /**
   * Alias for list.
   */
  public async getTickets(): Promise<Ticket[]> {
    return this.list();
  }

  /**
   * List ticket categories.
   * GET /v2/tickets/categories
   */
  public async getCategories(): Promise<TicketCategory[]> {
    return this.http.get<TicketCategory[]>('/v2/tickets/categories');
  }

  /**
   * Get single ticket by ID.
   * GET /v2/tickets/:ticketId
   */
  public async get(ticketId: string): Promise<Ticket> {
    return this.http.get<Ticket>(`/v2/tickets/${ticketId}`);
  }

  /**
   * Create a new support ticket.
   * Plain text message is automatically transformed to valid Lexical rich-text JSON format.
   * POST /v2/tickets
   */
  public async create(data: CreateTicketDto): Promise<Ticket> {
    // Only the keys the API accepts: unknown keys are rejected with 400 validation_failed
    const attachments = toAttachmentRefs(data.attachments);
    const payload = {
      title: data.title,
      categoryId: data.categoryId,
      message: toLexical(data.message),
      ...(attachments && { attachments }),
    };
    const ticket = await this.http.post<Ticket>('/v2/tickets', payload);
    this.events.emit('ticket:created', ticket);
    return ticket;
  }

  /**
   * Reply to a ticket, optionally with uploaded attachments.
   * Plain text message is automatically transformed to valid Lexical rich-text JSON format.
   * POST /v2/tickets/:ticketId/reply
   */
  public async reply(ticketId: string, replyData: ReplyTicketDto | string): Promise<Ticket> {
    const data: ReplyTicketDto = typeof replyData === 'string' ? { message: replyData } : replyData;
    const attachments = toAttachmentRefs(data.attachments);
    const payload = { message: toLexical(data.message), ...(attachments && { attachments }) };
    const response = await this.http.post<Ticket>(
      `/v2/tickets/${encodeURIComponent(ticketId)}/reply`,
      payload
    );
    this.events.emit('ticket:replied', { ticketId, response });
    return response;
  }

  /**
   * Upload one file for a later `create()` or `reply()` (pass the result, or its `id`, in `attachments`).
   * Images (PNG, JPG, WEBP) or PDF, up to 10 MB; the upload must be used within 24 hours.
   * POST /v2/tickets/attachments (multipart, field `file`)
   */
  public async uploadAttachment(file: Blob, filename?: string): Promise<TicketAttachment> {
    const form = new FormData();
    const name = filename ?? (typeof File !== 'undefined' && file instanceof File ? file.name : 'attachment');
    form.append('file', file, name);
    return this.http.postForm<TicketAttachment>('/v2/tickets/attachments', form);
  }

  /**
   * Fresh signed URL of an attachment (signed URLs expire after 5 minutes).
   * GET /v2/tickets/:ticketId/attachments/:attachmentId
   */
  public async getAttachment(ticketId: string, attachmentId: string): Promise<TicketAttachment> {
    return this.http.get<TicketAttachment>(
      `/v2/tickets/${encodeURIComponent(ticketId)}/attachments/${encodeURIComponent(attachmentId)}`
    );
  }

  /**
   * Close a ticket with optional resolution reason.
   * POST /v2/tickets/:ticketId/close
   */
  public async close(ticketId: string, reason?: string): Promise<Ticket> {
    const response = await this.http.post<Ticket>(
      `/v2/tickets/${encodeURIComponent(ticketId)}/close`,
      reason ? { reason } : {}
    );
    this.events.emit('ticket:closed', { ticketId, reason, response });
    return response;
  }

  /**
   * Reopen a closed ticket.
   * POST /v2/tickets/:ticketId/reopen (the creator may reopen; `/open` is the older staff route)
   */
  public async open(ticketId: string): Promise<Ticket> {
    const response = await this.http.post<Ticket>(`/v2/tickets/${encodeURIComponent(ticketId)}/reopen`, {});
    this.events.emit('ticket:opened', { ticketId, response });
    return response;
  }

  /**
   * Alias for open.
   */
  public async reopen(ticketId: string): Promise<Ticket> {
    return this.open(ticketId);
  }
}
