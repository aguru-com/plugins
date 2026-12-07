# Amazon SQS

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-amazon-sqs'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accessKeyId` | string | yes |  | Access Key ID. |
| `secretAccessKey` | string | yes |  | Secret Access Key. |
| `region` | string | yes |  | Region. One of `"us-east-1"`, `"us-east-2"`, `"us-west-1"`, `"us-west-2"`, `"af-south-1"`, `"ap-east-1"`, `"ap-south-1"`, `"ap-northeast-3"`, `"ap-northeast-2"`, `"ap-southeast-1"`, `"ap-southeast-2"`, `"ap-northeast-1"`, `"ca-central-1"`, `"eu-central-1"`, `"eu-west-1"`, `"eu-west-2"`, `"eu-south-1"`, `"eu-west-3"`, `"eu-north-1"`, `"me-south-1"`, `"sa-east-1"`, `"eu-south-2"`, `"ap-south-2"`, `"ap-southeast-3"`, `"ap-southeast-4"` and 11 more. |

## Actions

### `sendMessage`

**Send Message.** Sends one message to an Amazon SQS queue (standard or FIFO), given the full queue URL in "Queue URL (manual)" or the Queue dropdown. Supports an optional delay, string message attributes, and the message group ID (required for FIFO) and deduplication ID (FIFO without content-based deduplication). Returns the message ID. For 2 to 10 messages in one call, use Send Message Batch. Not idempotent on standard queues: each call enqueues a new message; on FIFO queues a repeat with the same deduplication ID within 5 minutes is dropped by SQS. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `messageBody` | string | yes |  | Message Body. The message content as text or JSON, up to 1 MiB. |
| `delaySeconds` | number | no |  | Delay (seconds). Seconds (0-900) to hide the message. Not supported on FIFO queues. |
| `messageAttributes` | object | no |  | Message Attributes. Up to 10 string attributes sent alongside the body. |
| `messageGroupId` | string | no |  | Message Group ID. Required for FIFO queues. Same-group messages arrive in order. |
| `messageDeduplicationId` | string | no |  | Message Deduplication ID. FIFO only. Required unless content-based deduplication is on. |

Output fields:

- `messageId`: Message ID
- `sequenceNumber`: Sequence Number
- `md5OfMessageBody`: MD5 of Message Body

### `send_message_batch`

**Send Message Batch.** Sends 2 to 10 messages (for a single message use Send Message) to one Amazon SQS queue in a single request. Each entry has a body and optional delay, message group ID and deduplication ID (FIFO). Returns per-entry successful and failed lists; partial failure does not fail the step, so check the failed list. Not idempotent on standard queues: rerunning enqueues the messages again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `entries` | array | yes |  | Messages. Between 1 and 10 messages. Each item: { `messageBody`, `delaySeconds`?, `messageGroupId`?, `messageDeduplicationId`? }. |

Output fields:

- `successful`: Successful
- `successful[].id`: Entry ID
- `successful[].messageId`: Message ID
- `successful[].sequenceNumber`: Sequence Number
- `successful[].md5OfMessageBody`: MD5 of Message Body
- `failed`: Failed
- `failed[].id`: Entry ID
- `failed[].code`: Error Code
- `failed[].message`: Error Message
- `failed[].senderFault`: Sender Fault (boolean)
- `successCount`: Success Count (number)
- `failureCount`: Failure Count (number)

### `receive_messages`

**Receive Messages.** Receives up to 10 messages from an Amazon SQS queue and returns each with its body, message ID, receipt handle and attributes. Receiving hides the messages from other consumers for the visibility timeout and increments their receive count; it does not delete them, so call Delete Message with the receipt handle once processed. Not idempotent: a second call returns different messages or none. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `maxNumberOfMessages` | number | no | `1` | Max Number of Messages. 1-10. Defaults to 1. |
| `visibilityTimeout` | number | no |  | Visibility Timeout (seconds). Seconds (0-43200) to hide received messages. Empty uses queue default. |
| `waitTimeSeconds` | number | no | `0` | Wait Time (seconds). Long polling wait (0-20) when the queue is empty. Defaults to 0. |
| `includeAttributes` | boolean | no | `true` | Include Attributes. Return system attributes and message attributes. |

Output fields:

- `messages`: Messages
- `messages[].messageId`: Message ID
- `messages[].receiptHandle`: Receipt Handle
- `messages[].body`: Body
- `messages[].md5OfBody`: MD5 of Body
- `messages[].sentAt`: Sent At (datetime)
- `messages[].approximateReceiveCount`: Approximate Receive Count (number)
- `messages[].approximateFirstReceiveAt`: First Received At (datetime)
- `messages[].senderId`: Sender ID
- `messages[].messageGroupId`: Message Group ID
- `messages[].messageDeduplicationId`: Message Deduplication ID
- `messages[].sequenceNumber`: Sequence Number
- `messages[].messageAttributes`: Message Attributes (an object whose keys vary)
- `count`: Count (number)

### `delete_message`

**Delete Message.** Permanently deletes one message from an Amazon SQS queue, identified by the receipt handle returned when the message was received (not the message ID). Use after a message has been processed. Repeating the delete with the same still-valid receipt handle succeeds without effect, but an expired or invalid receipt handle (for example after the visibility timeout ended and the message was received again) fails with ReceiptHandleIsInvalid. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `receiptHandle` | string | yes |  | Receipt Handle. The receipt handle from Receive Messages or the New Message trigger. |

Output fields:

- `success`: Success (boolean)
- `queueUrl`: Queue URL (url)

### `change_message_visibility`

**Change Message Visibility.** Changes the visibility timeout of one received Amazon SQS message, identified by its receipt handle. Use to get more processing time, or set 0 to release the message back to the queue immediately. The new timeout counts from now, so repeating the call with the same value restarts the timer rather than stacking. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `receiptHandle` | string | yes |  | Receipt Handle. The receipt handle from Receive Messages or the New Message trigger. |
| `visibilityTimeout` | number | yes |  | Visibility Timeout (seconds). New timeout from now, 0-43200 seconds. |

Output fields:

- `success`: Success (boolean)
- `visibilityTimeout`: Visibility Timeout (seconds) (number)

### `list_queues`

**List Queues.** Lists Amazon SQS queues in the connection region, optionally only those whose name starts with a prefix. Returns queue names and full URLs (use a URL as the queue for other actions), up to the max results; "truncated" is true when more queues exist. Read-only. Requires sqs:ListQueues permission. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueNamePrefix` | string | no |  | Queue Name Prefix. Only return queues whose name starts with this text (case-sensitive). |
| `maxResults` | number | no | `1000` | Max Results. 1-5000. Defaults to 1000. |

Output fields:

- `queues`: Queues
- `queues[].name`: Name
- `queues[].url`: URL (url)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `get_queue_attributes`

**Get Queue Attributes.** Returns the attributes of one Amazon SQS queue: approximate number of visible, in-flight and delayed messages, ARN, whether it is FIFO, visibility timeout, retention, delay, max message size, created and modified times, and redrive policy. Use to check queue depth or settings. Read-only; counts are approximate. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |

Output fields:

- `queueUrl`: Queue URL (url)
- `queueArn`: Queue ARN
- `approximateNumberOfMessages`: Messages Visible (number)
- `approximateNumberOfMessagesNotVisible`: Messages In Flight (number)
- `approximateNumberOfMessagesDelayed`: Messages Delayed (number)
- `fifoQueue`: FIFO Queue (boolean)
- `contentBasedDeduplication`: Content-Based Deduplication (boolean)
- `visibilityTimeout`: Visibility Timeout (seconds) (number)
- `messageRetentionPeriod`: Retention Period (seconds) (number)
- `maximumMessageSize`: Maximum Message Size (bytes) (number)
- `delaySeconds`: Delay (seconds) (number)
- `receiveMessageWaitTimeSeconds`: Receive Wait Time (seconds) (number)
- `createdAt`: Created At (datetime)
- `lastModifiedAt`: Last Modified At (datetime)
- `redrivePolicy`: Redrive Policy

### `purge_queue`

**Purge Queue.** Irreversibly deletes every message in an Amazon SQS queue (the queue itself stays). Only use when the user explicitly asks to empty a queue. SQS allows one purge per queue every 60 seconds; a second call within that window fails with PurgeQueueInProgress. Deletion can take up to 60 seconds to complete. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |

Output fields:

- `success`: Success (boolean)
- `queueUrl`: Queue URL (url)

### `get_queue_url`

**Get Queue URL.** Returns the full URL of one Amazon SQS queue in the connection region, looked up by its exact name (FIFO names end in ".fifo"). Optionally give the 12-digit AWS account ID that owns the queue to look up a queue shared from another account. Use the URL as the queue for other actions. Read-only; fails with QueueDoesNotExist if no queue has that name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueName` | string | yes |  | Queue Name. Exact queue name, case-sensitive. |
| `queueOwnerAccountId` | string | no |  | Queue Owner Account ID. Only for a queue owned by another AWS account. |

Output fields:

- `queueName`: Queue Name
- `queueUrl`: Queue URL (url)

### `create_queue`

**Create Queue.** Creates an Amazon SQS queue in the connection region and returns its URL. Set fifo to create a FIFO queue (".fifo" is added to the name if missing); content-based deduplication applies only to FIFO. Optional settings: visibility timeout, retention, delivery delay, max message size, receive wait time, a dead-letter queue (ARN plus max receive count) and tags. Idempotent when repeated with the same name and identical settings (returns the existing URL); fails with QueueNameExists if a queue with that name has different settings. A name of a queue deleted less than 60 seconds ago cannot be reused yet. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueName` | string | yes |  | Queue Name. Up to 80 letters, numbers, hyphens or underscores. |
| `fifo` | boolean | no | `false` | FIFO Queue. Strict ordering and exactly-once. Adds ".fifo" to the name. |
| `contentBasedDeduplication` | boolean | no | `false` | Content-Based Deduplication. FIFO only. Deduplicate by a hash of the message body. |
| `visibilityTimeout` | number | no |  | Visibility Timeout (seconds). 0-43200. AWS default is 30. |
| `messageRetentionPeriod` | number | no |  | Message Retention (seconds). 60-1209600 (14 days). AWS default is 345600 (4 days). |
| `delaySeconds` | number | no |  | Delivery Delay (seconds). 0-900. AWS default is 0. |
| `maximumMessageSize` | number | no |  | Maximum Message Size (bytes). 1024-1048576. AWS default is 1048576 (1 MiB). |
| `receiveMessageWaitTimeSeconds` | number | no |  | Receive Wait Time (seconds). 0-20. Above 0 enables long polling. |
| `deadLetterQueueArn` | string | no |  | Dead-Letter Queue ARN. ARN of the queue that receives failed messages. |
| `maxReceiveCount` | number | no |  | Max Receive Count. 1-1000. Receives before a message moves to the DLQ. |
| `tags` | object | no |  | Tags. Up to 50 key/value tags for cost tracking. |

Output fields:

- `queueName`: Queue Name
- `queueUrl`: Queue URL (url)
- `fifo`: FIFO Queue (boolean)

### `set_queue_attributes`

**Set Queue Attributes.** Updates settings of one existing Amazon SQS queue: visibility timeout, message retention, delivery delay, max message size, receive wait time, dead-letter queue (ARN plus max receive count) and, for FIFO queues, content-based deduplication. Only the provided settings are changed; others keep their current values. Idempotent: repeating with the same values leaves the queue unchanged. Changes can take up to 60 seconds to apply (retention up to 15 minutes). Returns the names of the attributes sent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `visibilityTimeout` | number | no |  | Visibility Timeout (seconds). 0-43200. AWS default is 30. |
| `messageRetentionPeriod` | number | no |  | Message Retention (seconds). 60-1209600 (14 days). AWS default is 345600 (4 days). |
| `delaySeconds` | number | no |  | Delivery Delay (seconds). 0-900. AWS default is 0. |
| `maximumMessageSize` | number | no |  | Maximum Message Size (bytes). 1024-1048576. AWS default is 1048576 (1 MiB). |
| `receiveMessageWaitTimeSeconds` | number | no |  | Receive Wait Time (seconds). 0-20. Above 0 enables long polling. |
| `deadLetterQueueArn` | string | no |  | Dead-Letter Queue ARN. ARN of the queue that receives failed messages. |
| `maxReceiveCount` | number | no |  | Max Receive Count. 1-1000. Receives before a message moves to the DLQ. |
| `contentBasedDeduplication` | string | no |  | Content-Based Deduplication. FIFO queues only. Leave empty to keep the current value. One of `"true"`, `"false"`. |

Output fields:

- `success`: Success (boolean)
- `queueUrl`: Queue URL (url)
- `updatedAttributes`: Updated Attributes

### `delete_queue`

**Delete Queue.** Permanently deletes one Amazon SQS queue and all messages in it. Irreversible: the messages cannot be recovered. Deletion can take up to 60 seconds, and a queue with the same name cannot be created until 60 seconds after the delete. Use only when the user explicitly wants the whole queue removed; to only empty it use Purge Queue, to remove one message use Delete Message. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |

Output fields:

- `success`: Success (boolean)
- `queueUrl`: Queue URL (url)

### `delete_message_batch`

**Delete Message Batch.** Permanently deletes 2 to 10 received messages (for one message use Delete Message) from one Amazon SQS queue, identified by their receipt handles (not message IDs). Entry IDs in the result are entry1..entryN in input order. Returns per-entry successful and failed lists; partial failure does not fail the step, so check the failed list (an expired handle fails with ReceiptHandleIsInvalid). Repeating with still-valid handles succeeds without effect. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `entries` | array | yes |  | Messages. Between 1 and 10 receipt handles. Each item: { `receiptHandle` }. |

Output fields:

- `successful`: Successful
- `successful[].id`: Entry ID
- `failed`: Failed
- `failed[].id`: Entry ID
- `failed[].code`: Error Code
- `failed[].message`: Error Message
- `failed[].senderFault`: Sender Fault (boolean)
- `successCount`: Success Count (number)
- `failureCount`: Failure Count (number)

### `change_message_visibility_batch`

**Change Message Visibility Batch.** Changes the visibility timeout of 2 to 10 received Amazon SQS messages (for one message use Change Message Visibility) in one queue, each identified by its receipt handle with its own timeout (0-43200 seconds; 0 releases it immediately). Entry IDs in the result are entry1..entryN in input order. Returns per-entry successful and failed lists; partial failure does not fail the step. Each timeout counts from now, so repeating restarts the timers. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `entries` | array | yes |  | Messages. Between 1 and 10 messages. Each item: { `receiptHandle`, `visibilityTimeout` }. |

Output fields:

- `successful`: Successful
- `successful[].id`: Entry ID
- `failed`: Failed
- `failed[].id`: Entry ID
- `failed[].code`: Error Code
- `failed[].message`: Error Message
- `failed[].senderFault`: Sender Fault (boolean)
- `successCount`: Success Count (number)
- `failureCount`: Failure Count (number)

### `tag_queue`

**Tag Queue.** Adds or overwrites key/value tags on one Amazon SQS queue (a queue holds at most 50 tags; keys are case-sensitive). Tags not mentioned are kept. Idempotent: repeating with the same tags leaves the queue unchanged. To remove tags use Untag Queue; to read them use List Queue Tags. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `tags` | object | yes |  | Tags. Key/value pairs to add or overwrite. |

Output fields:

- `success`: Success (boolean)
- `queueUrl`: Queue URL (url)
- `tagKeys`: Tag Keys

### `untag_queue`

**Untag Queue.** Removes the tags with the given keys (case-sensitive) from one Amazon SQS queue. The queue and its messages are not affected; keys that are not present are ignored, so repeating the call is safe. Use Tag Queue to add tags back and List Queue Tags to see current tags. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |
| `tagKeys` | array | yes |  | Tag Keys. Keys of the tags to remove. |

Output fields:

- `success`: Success (boolean)
- `queueUrl`: Queue URL (url)
- `tagKeys`: Tag Keys

### `list_queue_tags`

**List Queue Tags.** Returns all cost allocation tags on one Amazon SQS queue as a key/value object, plus the tag count. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queueUrl` | string | no |  | Queue. The queue to use. If your access key cannot list queues, leave this empty and fill "Queue URL (manual)" instead. A value the product loads from the provider, such as an id; write the value itself. |
| `manualQueueUrl` | string | no |  | Queue URL (manual). Full queue URL, e.g. https://sqs.us-east-1.amazonaws.com/123456789012/my-queue. Overrides the Queue dropdown when filled. |

Output fields:

- `queueUrl`: Queue URL (url)
- `tags`: Tags (an object whose keys vary)
- `count`: Count (number)
