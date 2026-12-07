# RabbitMQ

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-rabbitmq'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Connect to your RabbitMQ broker over AMQP. Add the Management API URL to let AI agents list queues, exchanges and bindings.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `host` | string | yes |  | Host. Broker host name or IP, without scheme or port (for example rabbitmq.example.com). |
| `username` | string | yes |  | Username. Username. |
| `password` | string | yes |  | Password. Password. |
| `port` | number | yes | `5672` | Port. AMQP port. Usually 5672, or 5671 with TLS. |
| `vhost` | string | no |  | Virtual Host. Virtual host name. Leave empty for the default "/". |
| `useTls` | boolean | no | `false` | Use TLS (amqps). Connect with TLS. Most hosted brokers require this. |
| `managementUrl` | string | no |  | Management API URL. Optional. Base URL of the RabbitMQ Management plugin (for example http://localhost:15672). Uses the same username and password. |

## Actions

### `sendMessageToExchange`

**Send Message to Exchange.** Send a message on a RabbitMQ exchange. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `exchange` | string | yes |  | Exchange. The name of the exchange to send the message to. |
| `routingKey` | string | no | `""` | Routing Key (Optional). The routing key to use when sending the message. |
| `data` | JSON | yes | `{"key":"value","nested":{"key":"value"},"array":["value1","value2"]}` | Data. The data to send. |
| `persistent` | boolean | no | `true` | Persistent. Ask the broker to write the message to disk so it survives a broker restart (only on durable queues). |
| `contentType` | string | no |  | Content Type. MIME type set on the message. Defaults to application/json, or text/plain when the data is plain text. |
| `headers` | JSON | no |  | Headers. Optional message headers as a JSON object, for example {"source": "activepieces"}. |

Output fields:

- `success`: Confirmed by Broker (boolean)
- `queue`: Queue
- `exchange`: Exchange
- `routingKey`: Routing Key
- `sizeBytes`: Size (filesize)
- `persistent`: Persistent (boolean)
- `contentType`: Content Type

### `sendMessageToQueue`

**Send Message to Queue.** Send a message on a RabbitMQ queue. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queue` | string | yes |  | Queue. The name of the queue to send the message to. It must already exist. |
| `data` | JSON | yes | `{"key":"value","nested":{"key":"value"},"array":["value1","value2"]}` | Data. The data to send. |
| `persistent` | boolean | no | `true` | Persistent. Ask the broker to write the message to disk so it survives a broker restart (only on durable queues). |
| `contentType` | string | no |  | Content Type. MIME type set on the message. Defaults to application/json, or text/plain when the data is plain text. |
| `headers` | JSON | no |  | Headers. Optional message headers as a JSON object, for example {"source": "activepieces"}. |

Output fields:

- `success`: Confirmed by Broker (boolean)
- `queue`: Queue
- `exchange`: Exchange
- `routingKey`: Routing Key
- `sizeBytes`: Size (filesize)
- `persistent`: Persistent (boolean)
- `contentType`: Content Type

### `rabbitmq_publish_to_queue`

**Publish to Queue.** Publishes one message straight onto an existing RabbitMQ queue through the default exchange, and waits for the broker to confirm it. Use Publish to Exchange instead when the message should be routed by an exchange and routing key. Use Get Queue Info or List Queues first if the queue name is unknown; the call fails if the queue does not exist. Not idempotent: every call adds a new message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queue` | string | yes |  | Queue. Exact name of an existing queue. |
| `message` | string | yes |  | Message. Message body. A valid JSON string is sent as application/json, anything else as text/plain. |
| `persistent` | boolean | no | `true` | Persistent. Ask the broker to write the message to disk so it survives a broker restart (only on durable queues). |
| `contentType` | string | no |  | Content Type. MIME type set on the message. Defaults to application/json, or text/plain when the data is plain text. |
| `headers` | JSON | no |  | Headers. Optional message headers as a JSON object, for example {"source": "activepieces"}. |

Output fields:

- `success`: Confirmed by Broker (boolean)
- `queue`: Queue
- `exchange`: Exchange
- `routingKey`: Routing Key
- `sizeBytes`: Size (filesize)
- `persistent`: Persistent (boolean)
- `contentType`: Content Type

### `rabbitmq_publish_to_exchange`

**Publish to Exchange.** Publishes one message to an existing RabbitMQ exchange with a routing key, and waits for the broker to confirm it. The exchange routes it to every bound queue whose binding matches; a message that matches no binding is dropped silently. Use List Exchanges and List Bindings to find the exchange and a matching routing key. Use Publish to Queue to target one queue directly. Not idempotent: every call publishes a new message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `exchange` | string | yes |  | Exchange. Exact name of an existing exchange. |
| `routingKey` | string | no |  | Routing Key. Routing key, for example orders.created. Leave empty for fanout exchanges. |
| `message` | string | yes |  | Message. Message body. A valid JSON string is sent as application/json, anything else as text/plain. |
| `persistent` | boolean | no | `true` | Persistent. Ask the broker to write the message to disk so it survives a broker restart (only on durable queues). |
| `contentType` | string | no |  | Content Type. MIME type set on the message. Defaults to application/json, or text/plain when the data is plain text. |
| `headers` | JSON | no |  | Headers. Optional message headers as a JSON object, for example {"source": "activepieces"}. |

Output fields:

- `success`: Confirmed by Broker (boolean)
- `queue`: Queue
- `exchange`: Exchange
- `routingKey`: Routing Key
- `sizeBytes`: Size (filesize)
- `persistent`: Persistent (boolean)
- `contentType`: Content Type

### `rabbitmq_get_queue_info`

**Get Queue Info.** Checks that a RabbitMQ queue exists and returns how many messages are ready and how many consumers are attached. Works without the Management API. Fails if the queue does not exist. Does not read or remove messages. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queue` | string | yes |  | Queue. Exact name of the queue. |

Output fields:

- `queue`: Queue
- `messageCount`: Ready Messages (number)
- `consumerCount`: Consumers (number)

### `rabbitmq_list_queues`

**List Queues.** Lists every queue in the connection's virtual host with its message and consumer counts. Use it to find the exact queue name before publishing or reading. Requires the Management API URL in the connection; without it the call fails with a message saying so. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `queues`: Queues
- `queues[].name`: Name
- `queues[].vhost`: Virtual Host
- `queues[].type`: Type
- `queues[].durable`: Durable (boolean)
- `queues[].messages`: Messages (number)
- `queues[].consumers`: Consumers (number)
- `queues[].state`: State
- `count`: Count (number)

### `rabbitmq_list_exchanges`

**List Exchanges.** Lists the exchanges in the connection's virtual host with their type (direct, topic, fanout, headers). The unnamed default exchange is left out. Use it to find an exchange name for Publish to Exchange. Requires the Management API URL in the connection; without it the call fails with a message saying so. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `exchanges`: Exchanges
- `exchanges[].name`: Name
- `exchanges[].type`: Type
- `exchanges[].durable`: Durable (boolean)
- `exchanges[].autoDelete`: Auto Delete (boolean)
- `exchanges[].internal`: Internal (boolean)
- `count`: Count (number)

### `rabbitmq_list_bindings`

**List Bindings.** Lists the bindings that route messages from exchanges to queues or other exchanges in the connection's virtual host. Filter by exchange to see which routing keys reach which queues before calling Publish to Exchange. Default-exchange bindings are left out. Requires the Management API URL in the connection; without it the call fails with a message saying so. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `exchange` | string | no |  | Exchange. Optional. Only return bindings whose source is this exchange. |

Output fields:

- `bindings`: Bindings
- `bindings[].source`: Source Exchange
- `bindings[].destination`: Destination
- `bindings[].destinationType`: Destination Type
- `bindings[].routingKey`: Routing Key
- `count`: Count (number)
