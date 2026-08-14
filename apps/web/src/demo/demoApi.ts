import type { AiAnswerResponse } from '../api/ai';
import type {
  ConversationDetail,
  ConversationListItem,
  ConversationStatus,
  ConversationWithCustomer,
  CreateConversationInput,
  CreateMessageInput,
  Message,
} from '../api/conversations';
import type { CreateCustomerInput, Customer } from '../api/customers';
import type { DashboardSummary } from '../api/dashboard';
import type {
  CreateDocumentInput,
  Document,
  UpdateDocumentInput,
} from '../api/documents';
import type { Profile, UpdateProfileInput } from '../api/profile';
import type {
  CreateWorkspaceInput,
  WorkspaceMembership,
} from '../api/workspaces';

export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

const workspaceId = 'workspace-northstar';
const demoDate = '2026-08-14T09:30:00.000Z';

let profile: Profile = {
  id: 'user-demo-agent',
  email: 'demo@supportmind.ai',
  firstName: 'Demo',
  lastName: 'Agent',
  createdAt: '2026-06-15T09:00:00.000Z',
  updatedAt: demoDate,
};

let memberships: WorkspaceMembership[] = [
  {
    id: 'membership-owner',
    role: 'OWNER',
    userId: profile.id,
    workspaceId,
    createdAt: '2026-06-15T09:00:00.000Z',
    updatedAt: demoDate,
    workspace: {
      id: workspaceId,
      name: 'Northstar Commerce',
      createdAt: '2026-06-15T09:00:00.000Z',
      updatedAt: demoDate,
    },
  },
];

let customers: Customer[] = [
  {
    id: 'customer-sarah',
    email: 'sarah.miller@example.com',
    name: 'Sarah Miller',
    workspaceId,
    createdAt: '2026-08-14T08:10:00.000Z',
    updatedAt: demoDate,
  },
  {
    id: 'customer-daniel',
    email: 'daniel.cho@example.com',
    name: 'Daniel Cho',
    workspaceId,
    createdAt: '2026-08-13T16:20:00.000Z',
    updatedAt: '2026-08-14T08:45:00.000Z',
  },
  {
    id: 'customer-amina',
    email: 'amina.yusuf@example.com',
    name: 'Amina Yusuf',
    workspaceId,
    createdAt: '2026-08-12T11:00:00.000Z',
    updatedAt: '2026-08-13T18:15:00.000Z',
  },
  {
    id: 'customer-lucas',
    email: 'lucas.martin@example.com',
    name: 'Lucas Martin',
    workspaceId,
    createdAt: '2026-08-11T10:00:00.000Z',
    updatedAt: '2026-08-13T13:30:00.000Z',
  },
];

function message(
  id: string,
  conversationId: string,
  body: string,
  sender: Message['sender'],
  createdAt: string,
): Message {
  return {
    id,
    body,
    sender,
    type: 'TEXT',
    conversationId,
    createdAt,
    updatedAt: createdAt,
  };
}

let conversations: ConversationDetail[] = [
  {
    id: 'conversation-refund',
    subject: 'Refund request after 10 days',
    status: 'OPEN',
    workspaceId,
    customerId: 'customer-sarah',
    customer: customers[0],
    createdAt: '2026-08-14T08:15:00.000Z',
    updatedAt: '2026-08-14T09:20:00.000Z',
    messages: [
      message(
        'message-refund-1',
        'conversation-refund',
        'Hi, I received my order 10 days ago but the size is not right. Can I still request a refund?',
        'CUSTOMER',
        '2026-08-14T08:15:00.000Z',
      ),
      message(
        'message-refund-2',
        'conversation-refund',
        'Absolutely — I am checking the policy and will help you with the next steps.',
        'AGENT',
        '2026-08-14T08:42:00.000Z',
      ),
      message(
        'message-refund-3',
        'conversation-refund',
        'Thanks. The product is unused and I still have the original packaging.',
        'CUSTOMER',
        '2026-08-14T09:20:00.000Z',
      ),
    ],
  },
  {
    id: 'conversation-shipping',
    subject: 'Express delivery status',
    status: 'PENDING',
    workspaceId,
    customerId: 'customer-daniel',
    customer: customers[1],
    createdAt: '2026-08-13T16:30:00.000Z',
    updatedAt: '2026-08-14T08:45:00.000Z',
    messages: [
      message(
        'message-shipping-1',
        'conversation-shipping',
        'My express order has not shipped yet. When should I expect the tracking link?',
        'CUSTOMER',
        '2026-08-13T16:30:00.000Z',
      ),
      message(
        'message-shipping-2',
        'conversation-shipping',
        'We are checking the carrier handoff and will update you shortly.',
        'AGENT',
        '2026-08-14T08:45:00.000Z',
      ),
    ],
  },
  {
    id: 'conversation-damaged',
    subject: 'Damaged item replacement',
    status: 'RESOLVED',
    workspaceId,
    customerId: 'customer-amina',
    customer: customers[2],
    createdAt: '2026-08-12T11:10:00.000Z',
    updatedAt: '2026-08-13T18:15:00.000Z',
    messages: [
      message(
        'message-damaged-1',
        'conversation-damaged',
        'The lamp arrived with a cracked base. I have attached photos to my original email.',
        'CUSTOMER',
        '2026-08-12T11:10:00.000Z',
      ),
      message(
        'message-damaged-2',
        'conversation-damaged',
        'A replacement has been approved and will ship within one business day.',
        'AGENT',
        '2026-08-13T18:15:00.000Z',
      ),
    ],
  },
  {
    id: 'conversation-invoice',
    subject: 'Business invoice correction',
    status: 'OPEN',
    workspaceId,
    customerId: 'customer-lucas',
    customer: customers[3],
    createdAt: '2026-08-13T12:55:00.000Z',
    updatedAt: '2026-08-13T13:30:00.000Z',
    messages: [
      message(
        'message-invoice-1',
        'conversation-invoice',
        'Could you update the company name and tax number on invoice NC-1842?',
        'CUSTOMER',
        '2026-08-13T12:55:00.000Z',
      ),
    ],
  },
];

let documents: Document[] = [
  {
    id: 'document-refunds',
    title: 'Refund and Return Policy',
    status: 'PUBLISHED',
    workspaceId,
    createdAt: '2026-07-02T09:00:00.000Z',
    updatedAt: '2026-08-13T15:20:00.000Z',
    content:
      'Customers may request a refund within 14 days of receiving an order. Items must be unused and returned in their original packaging. Approved refunds are processed within 5 business days. Original shipping fees are not refundable unless the product arrived damaged or incorrect.',
  },
  {
    id: 'document-shipping',
    title: 'Shipping and Delivery',
    status: 'PUBLISHED',
    workspaceId,
    createdAt: '2026-07-05T09:00:00.000Z',
    updatedAt: '2026-08-12T11:10:00.000Z',
    content:
      'Standard orders ship within 2 business days and usually arrive 3 to 5 business days after dispatch. Express orders placed before 14:00 ship the same business day. Tracking details are emailed after the carrier accepts the parcel.',
  },
  {
    id: 'document-damaged',
    title: 'Damaged or Incorrect Orders',
    status: 'PUBLISHED',
    workspaceId,
    createdAt: '2026-07-08T09:00:00.000Z',
    updatedAt: '2026-08-10T14:40:00.000Z',
    content:
      'For damaged or incorrect orders, customers should contact support within 7 days and include clear photos. Replacement shipping is free. Customers do not need to return visibly damaged low-value items unless requested by support.',
  },
  {
    id: 'document-invoices',
    title: 'Business Invoices',
    status: 'DRAFT',
    workspaceId,
    createdAt: '2026-08-09T10:30:00.000Z',
    updatedAt: '2026-08-09T10:30:00.000Z',
    content:
      'Business customers can request invoice corrections within 30 days. Company name, registered address, and tax number must be supplied exactly as they should appear on the corrected invoice.',
  },
];

const wait = (milliseconds = 120) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));

const clone = <T,>(value: T): T => structuredClone(value);

const now = () => new Date().toISOString();

function requireConversation(conversationId: string) {
  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    throw new Error('Demo conversation not found');
  }

  return conversation;
}

export async function demoLogin() {
  await wait();
  return {
    user: { id: profile.id, email: profile.email },
    accessToken: 'supportmind-demo-token',
  };
}

export async function demoGetMe() {
  await wait(60);
  return { id: profile.id, email: profile.email };
}

export async function demoGetWorkspaces() {
  await wait();
  return clone(memberships);
}

export async function demoGetCurrentWorkspace() {
  await wait(60);
  return clone(memberships[0]);
}

export async function demoCreateWorkspace(input: CreateWorkspaceInput) {
  await wait();
  const timestamp = now();
  const id = `workspace-${memberships.length + 1}`;
  const membership: WorkspaceMembership = {
    id: `membership-${memberships.length + 1}`,
    role: 'OWNER',
    userId: profile.id,
    workspaceId: id,
    createdAt: timestamp,
    updatedAt: timestamp,
    workspace: {
      id,
      name: input.name,
      createdAt: timestamp,
      updatedAt: timestamp,
    },
  };
  memberships = [membership, ...memberships];
  return clone(membership);
}

export async function demoFetchCustomers() {
  await wait();
  return clone(customers);
}

export async function demoCreateCustomer(input: CreateCustomerInput) {
  await wait();
  const timestamp = now();
  const customer: Customer = {
    id: `customer-${customers.length + 1}`,
    email: input.email,
    name: input.name ?? null,
    workspaceId,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  customers = [customer, ...customers];
  return clone(customer);
}

function toListItem(conversation: ConversationDetail): ConversationListItem {
  return {
    ...conversation,
    messages: conversation.messages.length
      ? [conversation.messages[conversation.messages.length - 1]]
      : [],
  };
}

export async function demoFetchConversations() {
  await wait();
  return clone(conversations.map(toListItem));
}

export async function demoFetchConversation(conversationId: string) {
  await wait();
  return clone(requireConversation(conversationId));
}

export async function demoCreateConversation(
  input: CreateConversationInput,
): Promise<ConversationWithCustomer> {
  await wait();
  const customer = customers.find((item) => item.id === input.customerId);

  if (!customer) {
    throw new Error('Demo customer not found');
  }

  const timestamp = now();
  const conversation: ConversationDetail = {
    id: `conversation-${conversations.length + 1}`,
    subject: input.subject ?? null,
    status: 'OPEN',
    workspaceId,
    customerId: customer.id,
    customer,
    createdAt: timestamp,
    updatedAt: timestamp,
    messages: [],
  };
  conversations = [conversation, ...conversations];
  return clone(conversation);
}

export async function demoUpdateConversationStatus(
  conversationId: string,
  status: ConversationStatus,
) {
  await wait(80);
  const conversation = requireConversation(conversationId);
  conversation.status = status;
  conversation.updatedAt = now();
  return clone(conversation);
}

export async function demoCreateMessage(
  conversationId: string,
  input: CreateMessageInput,
) {
  await wait();
  const conversation = requireConversation(conversationId);
  const timestamp = now();
  const nextMessage: Message = {
    id: `message-${conversation.messages.length + 1}-${Date.now()}`,
    body: input.body,
    sender: input.sender,
    type: input.type ?? 'TEXT',
    conversationId,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  conversation.messages.push(nextMessage);
  conversation.updatedAt = timestamp;
  return clone(nextMessage);
}

const refundAnswer: AiAnswerResponse = {
  answer:
    'Yes. The request is within the 14-day refund window. Ask the customer to return the unused item in its original packaging; once approved, the refund will be processed within 5 business days.',
  sources: [
    {
      chunkId: 'chunk-refunds-1',
      documentId: 'document-refunds',
      documentTitle: 'Refund and Return Policy',
      content:
        'Customers may request a refund within 14 days of receiving an order. Items must be unused and returned in their original packaging.',
      distance: 0.082,
      similarityScore: 0.918,
    },
    {
      chunkId: 'chunk-refunds-2',
      documentId: 'document-refunds',
      documentTitle: 'Refund and Return Policy',
      content: 'Approved refunds are processed within 5 business days.',
      distance: 0.134,
      similarityScore: 0.866,
    },
  ],
};

export async function demoAskAi(question: string) {
  await wait(650);

  if (question.toLowerCase().includes('ship')) {
    return clone({
      answer:
        'Standard orders ship within 2 business days. Express orders placed before 14:00 ship the same business day, and the tracking link is emailed after carrier acceptance.',
      sources: [
        {
          chunkId: 'chunk-shipping-1',
          documentId: 'document-shipping',
          documentTitle: 'Shipping and Delivery',
          content:
            'Standard orders ship within 2 business days. Express orders placed before 14:00 ship the same business day.',
          distance: 0.096,
          similarityScore: 0.904,
        },
      ],
    } satisfies AiAnswerResponse);
  }

  return clone(refundAnswer);
}

export async function demoSuggestReply(conversationId: string) {
  await wait(650);
  requireConversation(conversationId);
  return clone({
    ...refundAnswer,
    answer:
      'Hi Sarah, yes — your request is still within our 14-day refund window. Since the item is unused and in its original packaging, you can return it for a refund. Once approved, we will process the refund within 5 business days.',
  });
}

export async function demoGetDocuments() {
  await wait();
  return clone(documents);
}

export async function demoGetDocument(documentId: string) {
  await wait();
  const document = documents.find((item) => item.id === documentId);

  if (!document) {
    throw new Error('Demo document not found');
  }

  return clone(document);
}

export async function demoCreateDocument(input: CreateDocumentInput) {
  await wait();
  const timestamp = now();
  const document: Document = {
    id: `document-${documents.length + 1}`,
    title: input.title,
    content: input.content,
    status: input.status ?? 'DRAFT',
    workspaceId,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  documents = [document, ...documents];
  return clone(document);
}

export async function demoUpdateDocument(documentId: string, input: UpdateDocumentInput) {
  await wait();
  const document = documents.find((item) => item.id === documentId);

  if (!document) {
    throw new Error('Demo document not found');
  }

  Object.assign(document, input, { updatedAt: now() });
  return clone(document);
}

export async function demoDeleteDocument(documentId: string) {
  await wait();
  const document = documents.find((item) => item.id === documentId);

  if (!document) {
    throw new Error('Demo document not found');
  }

  documents = documents.filter((item) => item.id !== documentId);
  return clone(document);
}

export async function demoDashboardSummary(): Promise<DashboardSummary> {
  await wait();
  return clone({
    totals: {
      customers: customers.length,
      conversations: conversations.length,
      openConversations: conversations.filter((item) => item.status === 'OPEN').length,
      pendingConversations: conversations.filter((item) => item.status === 'PENDING').length,
      resolvedConversations: conversations.filter((item) => item.status === 'RESOLVED').length,
      documents: documents.length,
    },
    recentConversations: conversations.slice(0, 4).map(toListItem),
    recentDocuments: documents.slice(0, 4),
  });
}

export async function demoFetchProfile() {
  await wait();
  return clone(profile);
}

export async function demoUpdateProfile(input: UpdateProfileInput) {
  await wait();
  profile = { ...profile, ...input, updatedAt: now() };
  return clone(profile);
}
