# AWS Bedrock

Build generative AI applications with foundation models

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-amazon-bedrock'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Connect your AWS account to use Amazon Bedrock AI models.
>
> **How to get your credentials:**
> 1. Open the [AWS IAM Console](https://console.aws.amazon.com/iam/) and go to **Users**.
> 2. Select your user (or create a new one), then go to **Security credentials**.
> 3. Click **Create access key** — copy both the Access Key ID and Secret Access Key.
> 4. Make sure the IAM user has the **AmazonBedrockFullAccess** policy attached.
>
> **Enable model access:** In the [AWS Bedrock Console](https://console.aws.amazon.com/bedrock/), go to **Model access** and request access to the models you want to use.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accessKeyId` | string | yes |  | Access Key ID. Your AWS access key ID. Found in AWS IAM Console → Users → Security credentials. |
| `secretAccessKey` | string | yes |  | Secret Access Key. Your AWS secret access key. Only shown once when you create the access key — store it safely. |
| `sessionToken` | string | no |  | Session Token. Only for temporary credentials from AWS SSO or STS. They expire. |
| `region` | string | yes |  | Region. One of `"us-east-1"`, `"us-east-2"`, `"us-west-2"`, `"ap-south-2"`, `"ap-south-1"`, `"ap-northeast-3"`, `"ap-northeast-2"`, `"ap-southeast-1"`, `"ap-southeast-2"`, `"ap-northeast-1"`, `"ca-central-1"`, `"eu-central-1"`, `"eu-west-1"`, `"eu-west-2"`, `"eu-south-1"`, `"eu-west-3"`, `"eu-south-2"`, `"eu-north-1"`, `"eu-central-2"`, `"sa-east-1"`. |

### `OIDC`: AWS Bedrock (IAM Role / OIDC)

> Connect your AWS account using an IAM Role via OIDC — no permanent keys required.
>
> Activepieces acts as an OIDC identity provider. AWS trusts this provider and issues temporary credentials via `AssumeRoleWithWebIdentity`.
>
> **Setup steps:**
> 1. In AWS IAM → Identity Providers → Create Provider:
> - Provider type: **OpenID Connect**
> - Provider URL: `{{frontendUrl}}`
> - Audience: `sts.amazonaws.com`
>
> > AWS fetches `{{frontendUrl}}/.well-known/openid-configuration` to discover the OIDC metadata. If your frontend and API run on different domains, make sure the API server is reachable at `{{frontendUrl}}` (or that your frontend proxies `/.well-known/*` to the API), otherwise `AssumeRoleWithWebIdentity` will fail.
> 2. Create an IAM Role with this trust policy:
> ```json
> {
> "Version": "2012-10-17",
> "Statement": [{
> "Effect": "Allow",
> "Principal": { "Federated": "arn:aws:iam::YOUR_ACCOUNT_ID:oidc-provider/{{frontendHost}}" },
> "Action": "sts:AssumeRoleWithWebIdentity",
> "Condition": {
> "StringEquals": {
> "{{frontendHost}}:aud": "sts.amazonaws.com"
> },
> "StringLike": {
> "{{frontendHost}}:sub": "platform:{{platformId}}:project:{{projectId}}"
> }
> }
> }]
> }
> ```
> 3. Attach Bedrock permissions to the role (e.g. the `AmazonBedrockFullAccess` policy) and paste the **Role ARN** below.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roleArn` | string | yes |  | Role ARN. The ARN of the IAM role to assume (e.g. arn:aws:iam::123456789012:role/MyRole). |
| `region` | string | yes |  | Region. One of `"us-east-1"`, `"us-east-2"`, `"us-west-2"`, `"ap-south-2"`, `"ap-south-1"`, `"ap-northeast-3"`, `"ap-northeast-2"`, `"ap-southeast-1"`, `"ap-southeast-2"`, `"ap-northeast-1"`, `"ca-central-1"`, `"eu-central-1"`, `"eu-west-1"`, `"eu-west-2"`, `"eu-south-1"`, `"eu-west-3"`, `"eu-south-2"`, `"eu-north-1"`, `"eu-central-2"`, `"sa-east-1"`. |

## Actions

### `send_prompt`

**Ask Bedrock.** Sends a text prompt to a foundation model on Amazon Bedrock via the Converse API and returns the generated text, with optional system prompt, temperature, top-p, max-tokens, and stop sequences; leave Conversation Memory ID empty for a stateless one-off question or set one to persist message history across runs, and optionally attach a single file either uploaded directly or referenced by S3 bucket and key. This is the general-purpose text entry point for Bedrock - prefer Generate Content from Image for a one-off vision question, Generate Image to produce a picture, or Generate Embeddings for vectors. Requires a model id enabled in the connected AWS region. Not idempotent: each call bills a fresh non-deterministic completion and appends to the stored history whenever a memory key is set. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Model. The foundation model to use for generation. A value the product loads from the provider, such as an id; write the value itself. |
| `prompt` | string | yes |  | Prompt. The message or question to send to the model. |
| `systemPrompt` | string | no |  | System Prompt. Instructions that set the model's behavior and persona (e.g. "You are a helpful assistant that replies concisely."). |
| `temperature` | number | no | `0.7` | Temperature. Controls how creative or predictable the response is. Lower values (e.g. 0.2) give focused, consistent answers. Higher values (e.g. 0.9) give more varied, creative output. |
| `maxTokens` | number | no | `2048` | Maximum Tokens. The maximum length of the response. One token is roughly 4 characters. 2048 tokens ≈ ~1500 words. |
| `topP` | number | no | `1` | Top P. Limits the pool of words the model picks from (0–1). Lower values make responses more focused. Leave at 1 to disable this filter and use Temperature instead. |
| `stopSequences` | array | no |  | Stop Sequences. Text strings that, when generated, cause the model to stop immediately (e.g. "END" or "\n\n"). Up to 4 sequences. |
| `memoryKey` | string | no |  | Conversation Memory ID. A unique name for this conversation's memory (e.g. "support-chat-user-123"). When set, the model remembers previous messages in this flow. Leave empty for a single-turn interaction with no memory. |
| `attachmentSource` | string | no |  | Attachment Source (Optional). Optionally include a file alongside your prompt. Choose whether to upload directly or reference one from S3. One of `"file"`, `"s3"`. |
| `attachment` | object | no |  | Attachment. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `text`: Text
- `stopReason`: Stop Reason
- `usage`: Usage
- `usage.inputTokens`: Input Tokens (number)
- `usage.outputTokens`: Output Tokens (number)
- `usage.totalTokens`: Total Tokens (number)
- `latencyMs`: Latency (ms) (number)

### `generate_content_from_image`

**Generate Content from Image.** Asks a vision-capable Bedrock foundation model a question about one image and returns the answer as text; the image is supplied either as an uploaded file or by S3 bucket and key, and the model list is filtered to models that accept image input. Pick this for one-off image understanding such as OCR, description, classification, or extraction, and use Ask Bedrock instead when the prompt is text-only, needs conversation memory, or carries a document, video, or audio attachment; use Generate Image to create a picture rather than read one. Not idempotent: each call bills a fresh non-deterministic completion. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Model. The foundation model to use. Must support image input. A value the product loads from the provider, such as an id; write the value itself. |
| `source` | string | yes | `"file"` | Image Source. Choose how to provide the image — upload directly or reference one already in S3. One of `"file"`, `"s3"`. |
| `image` | object | yes |  | Image. An object whose fields depend on other inputs; the product shows them. |
| `prompt` | string | yes |  | Prompt. What do you want the model to tell you about the image? |
| `systemPrompt` | string | no |  | System Prompt. Instructions that guide the model behavior. |
| `temperature` | number | no | `0.7` | Temperature. Controls randomness. Lower values produce more deterministic output. |
| `maxTokens` | number | no | `2048` | Maximum Tokens. The maximum number of tokens to generate. |

Output fields:

- `text`: Text
- `stopReason`: Stop Reason
- `usage`: Usage
- `usage.inputTokens`: Input Tokens (number)
- `usage.outputTokens`: Output Tokens (number)
- `usage.totalTokens`: Total Tokens (number)
- `latencyMs`: Latency (ms) (number)

### `generate_image`

**Generate Image.** Generates one image from a text prompt using a Bedrock image model (Amazon Titan Image Generator, Nova Canvas, or Stability AI) and stores it as a file reference; supports a negative prompt, width and height, and a seed for reproducible output. Pick this to create new imagery from a description - use Generate Content from Image to interpret an existing image, and Ask Bedrock for text output. Requires an image-output model enabled in the connected AWS region, at a resolution that model supports. Not idempotent: each call invokes the model and writes a new file, though a fixed seed with the same prompt reproduces the same picture. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Model. The image generation model to use. A value the product loads from the provider, such as an id; write the value itself. |
| `prompt` | string | yes |  | Prompt. A text description of the image you want to generate. |
| `negativePrompt` | string | no |  | Negative Prompt. Describe what you do NOT want in the image. Helps refine the output. |
| `width` | number | no | `1024` | Width. Image width in pixels. Must be supported by the model. |
| `height` | number | no | `1024` | Height. Image height in pixels. Must be supported by the model. |
| `seed` | number | no |  | Seed. A seed for reproducible results. Use the same seed and prompt to get the same image. |

Output fields:

- `image`: Image File
- `model`: Model

### `generate_embeddings`

**Generate Embeddings.** Converts one text string into a numeric embedding vector using a Bedrock embedding model (Amazon Titan Embed, Cohere Embed, Nova Multimodal, or TwelveLabs), returning the vector and its dimension count; the request shape is adapted per model family, so Vector Dimensions, Normalize, and Embedding Purpose only take effect on the families that support them. Pick this for semantic search, similarity, or clustering pipelines rather than Ask Bedrock, which returns prose. Handles a single text per call - loop for batches - and requires an embedding-capable model enabled in the connected AWS region. Deterministic stateless inference, so repeat calls with the same input are idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Model. The embedding model to use. A value the product loads from the provider, such as an id; write the value itself. |
| `inputText` | string | yes |  | Input Text. The text to generate embeddings for. |
| `embeddingPurpose` | string | no | `"GENERIC_INDEX"` | Embedding Purpose. How the embeddings will be used — helps the model optimize the output. Only applies to Nova Multimodal Embeddings models. Leave as "Generic Index" if unsure. One of `"GENERIC_INDEX"`, `"GENERIC_RETRIEVAL"`, `"TEXT_RETRIEVAL"`, `"CLASSIFICATION"`, `"CLUSTERING"`. |
| `dimensions` | number | no |  | Vector Dimensions. Size of the output vector. Larger = more accurate but slower/costlier. Titan Embed v2 supports: 256, 512, 1024. Nova Multimodal supports: 256, 384, 1024, 3072. Leave blank to use the model default. |
| `normalize` | boolean | no | `true` | Normalize Output. Scale the output vector so its values range between -1 and 1. Recommended for similarity comparisons. Only supported by Titan Embed v2. |

Output fields:

- `embedding`: Embedding
- `dimensions`: Dimensions (number)
- `model`: Model

### `amazon_bedrock_converse`

**Converse.** Calls the Amazon Bedrock Converse API with a model, inference profile, prompt router or managed prompt and returns the model's reply message, stop reason and token usage. Supports prior messages, a system prompt, tool definitions, a guardrail and prompt variables; pick it over Ask Bedrock when you need tools, multi-turn history or a managed prompt from List Prompts (pass its version ARN from Create Prompt Version as the model id, fill promptVariables, and leave the system prompt, inference settings and tools empty: the prompt supplies them). Get model ids from List Foundation Models or List Inference Profiles. Not idempotent: each call bills a new, non-deterministic completion. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model ID. A modelId from List Foundation Models, an inferenceProfileId from List Inference Profiles, a promptRouterArn, or a prompt version ARN from Create Prompt Version. |
| `prompt` | string | no |  | Prompt. The new user message. Appended after Messages when both are set. |
| `messages` | JSON | no |  | Messages. Earlier turns as a JSON array of Converse messages, e.g. [{"role": "user", "content": [{"text": "Hi"}]}, {"role": "assistant", "content": [{"text": "Hello"}]}]. Use it to send tool results back too. |
| `system` | string | no |  | System Prompt. Instructions that set the model's behaviour. |
| `maxTokens` | number | no |  | Max Tokens. The maximum number of tokens to generate. |
| `temperature` | number | no |  | Temperature. Randomness between 0 and 1. |
| `topP` | number | no |  | Top P. Nucleus sampling between 0 and 1. |
| `stopSequences` | array | no |  | Stop Sequences. Strings that stop generation when produced. |
| `toolConfig` | JSON | no |  | Tool Configuration. Tools the model may call, as a Converse toolConfig object: {"tools": [{"toolSpec": {"name": "...", "description": "...", "inputSchema": {"json": {...}}}}], "toolChoice": {"auto": {}}}. |
| `guardrailId` | string | no |  | Guardrail ID. The id or ARN of a guardrail set up in the Amazon Bedrock console, to apply to this call. |
| `guardrailVersion` | string | no |  | Guardrail Version. The guardrail version, e.g. "1", or "DRAFT". Required with Guardrail ID. |
| `promptVariables` | object | no |  | Prompt Variables. Values for the {{variables}} of a managed prompt, as name → text. |
| `additionalModelRequestFields` | JSON | no |  | Additional Model Request Fields. Model-specific parameters Converse does not cover, e.g. {"top_k": 50}. |

Output fields:

- `output`: Output
- `output.message`: Message
- `output.message.role`: Role
- `output.message.content`: Content
- `output.message.content[].text`: Text
- `output.message.content[].toolUse`: Tool Use
- `output.message.content[].toolUse.toolUseId`: Tool Use ID
- `output.message.content[].toolUse.name`: Name
- `output.message.content[].toolUse.input`: Input
- `stopReason`: Stop Reason
- `usage`: Usage
- `usage.inputTokens`: Input Tokens (number)
- `usage.outputTokens`: Output Tokens (number)
- `usage.totalTokens`: Total Tokens (number)
- `metrics`: Metrics
- `metrics.latencyMs`: Latency (ms) (number)

### `amazon_bedrock_count_tokens`

**Count Tokens.** Counts how many input tokens a Converse request would use for a model, without running it or billing tokens, to check a prompt fits the context window or to estimate cost. Takes the same prompt, messages and system prompt as Converse. Only some models support it (e.g. Anthropic Claude Sonnet 4.6 and Opus 4.5; not every newer model); the model id must be a foundation modelId from List Foundation Models, not an inference profile. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model ID. A foundation modelId from List Foundation Models, e.g. "anthropic.claude-sonnet-4-6". |
| `prompt` | string | no |  | Prompt. The user message to count. Appended after Messages when both are set. |
| `messages` | JSON | no |  | Messages. Earlier turns as a JSON array of Converse messages, as in Converse. |
| `system` | string | no |  | System Prompt. The system prompt to include in the count. |

Output fields:

- `inputTokens`: Input Tokens (number)

### `amazon_bedrock_get_foundation_model_availability`

**Get Foundation Model Availability.** Reports whether the connected AWS account can invoke a foundation model in the connection's region: its region availability, whether the account is authorized and entitled, and whether a marketplace agreement is in place. Call it before Converse or Invoke Model when a model call fails with access denied. Takes a modelId from List Foundation Models. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model ID. The modelId returned by List Foundation Models, e.g. "amazon.nova-micro-v1:0". |

Output fields:

- `modelId`: Model ID
- `agreementAvailability`: Agreement Availability
- `agreementAvailability.status`: Status
- `authorizationStatus`: Authorization Status
- `entitlementAvailability`: Entitlement Availability
- `regionAvailability`: Region Availability

### `amazon_bedrock_get_foundation_model`

**Get Foundation Model.** Gets one Amazon Bedrock foundation model by its modelId or ARN from List Foundation Models: provider, input and output modalities, supported inference and customization types, streaming support and lifecycle status. Use Get Foundation Model Availability to check whether the account can actually invoke it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model ID. The modelId or modelArn returned by List Foundation Models, e.g. "amazon.nova-micro-v1:0". |

Output fields:

- `modelDetails`: Model Details
- `modelDetails.modelArn`: Model ARN
- `modelDetails.modelId`: Model ID
- `modelDetails.modelName`: Model Name
- `modelDetails.providerName`: Provider Name
- `modelDetails.inputModalities`: Input Modalities
- `modelDetails.outputModalities`: Output Modalities
- `modelDetails.responseStreamingSupported`: Response Streaming Supported (boolean)
- `modelDetails.customizationsSupported`: Customizations Supported
- `modelDetails.inferenceTypesSupported`: Inference Types Supported
- `modelDetails.modelLifecycle`: Model Lifecycle
- `modelDetails.modelLifecycle.status`: Status
- `modelDetails.modelLifecycle.startOfLifeTime`: Start Of Life Time (datetime)

### `amazon_bedrock_get_inference_profile`

**Get Inference Profile.** Gets one Amazon Bedrock inference profile by the inferenceProfileId or ARN from List Inference Profiles: its type, status and the model ARNs in each region it routes to. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inferenceProfileId` | string | yes |  | Inference Profile ID. The inferenceProfileId or inferenceProfileArn returned by List Inference Profiles. |

Output fields:

- `inferenceProfileName`: Inference Profile Name
- `inferenceProfileArn`: Inference Profile ARN
- `models`: Models
- `models[].modelArn`: Model ARN
- `inferenceProfileId`: Inference Profile ID
- `status`: Status
- `type`: Type
- `description`: Description
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `amazon_bedrock_get_prompt_router`

**Get Prompt Router.** Gets one Amazon Bedrock prompt router by the promptRouterArn from List Prompt Routers: the models it chooses between, its fallback model, its routing criteria and status. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `promptRouterArn` | string | yes |  | Prompt Router ARN. The promptRouterArn returned by List Prompt Routers. |

Output fields:

- `promptRouterName`: Prompt Router Name
- `routingCriteria`: Routing Criteria
- `routingCriteria.responseQualityDifference`: Response Quality Difference (number)
- `promptRouterArn`: Prompt Router ARN
- `models`: Models
- `models[].modelArn`: Model ARN
- `fallbackModel`: Fallback Model
- `fallbackModel.modelArn`: Model ARN
- `status`: Status
- `type`: Type
- `description`: Description
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `amazon_bedrock_invoke_model`

**Invoke Model.** Calls an Amazon Bedrock model with the model provider's native JSON request body and returns the parsed JSON response, for features Converse does not expose (e.g. embeddings with model-specific options, image models, rerank models). The body format differs per provider; see the model's Bedrock documentation. Prefer Converse for chat and text generation. Not idempotent: each call bills a new invocation. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model ID. A modelId from List Foundation Models or an inferenceProfileId from List Inference Profiles. |
| `body` | JSON | yes |  | Body. The model's native request body, e.g. {"inputText": "hello"} for Titan Text Embeddings V2, or {"messages": [...], "max_tokens": 512, "anthropic_version": "bedrock-2023-05-31"} for Anthropic models. |
| `guardrailId` | string | no |  | Guardrail ID. The id or ARN of a guardrail set up in the Amazon Bedrock console, to apply to this call. |
| `guardrailVersion` | string | no |  | Guardrail Version. The guardrail version, e.g. "1", or "DRAFT". Required with Guardrail ID. |

Output fields:

- `body`: Body
- `contentType`: Content Type

### `amazon_bedrock_list_foundation_models`

**List Foundation Models.** Lists the Amazon Bedrock foundation models offered in the connection's region, optionally filtered by provider, output modality, inference type or customization type. Returns each model's modelId, which Converse, Invoke Model, Count Tokens, Get Foundation Model and Get Foundation Model Availability take; a model listed here may still need access granted, which Get Foundation Model Availability reports. Models that only run through a cross-region inference profile are listed with inference type INFERENCE_PROFILE; call them with an id from List Inference Profiles. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | no |  | Provider. Only models from this provider, e.g. "Amazon", "Anthropic", "Meta", "Mistral AI", "Cohere". |
| `outputModality` | string | no |  | Output Modality. Only models that produce this kind of output. One of `"EMBEDDING"`, `"IMAGE"`, `"TEXT"`. |
| `inferenceType` | string | no |  | Inference Type. Only models that support this inference type. One of `"ON_DEMAND"`, `"PROVISIONED"`. |
| `customizationType` | string | no |  | Customization Type. Only models that support this kind of customization. One of `"CONTINUED_PRE_TRAINING"`, `"DISTILLATION"`, `"FINE_TUNING"`. |

Output fields:

- `models`: Models
- `models[].modelArn`: Model ARN
- `models[].modelId`: Model ID
- `models[].modelName`: Model Name
- `models[].providerName`: Provider Name
- `models[].inputModalities`: Input Modalities
- `models[].outputModalities`: Output Modalities
- `models[].responseStreamingSupported`: Response Streaming Supported (boolean)
- `models[].customizationsSupported`: Customizations Supported
- `models[].inferenceTypesSupported`: Inference Types Supported
- `models[].modelLifecycle`: Model Lifecycle
- `models[].modelLifecycle.status`: Status
- `models[].modelLifecycle.startOfLifeTime`: Start Of Life Time (datetime)
- `count`: Count (number)

### `amazon_bedrock_list_inference_profiles`

**List Inference Profiles.** Lists Amazon Bedrock inference profiles one page at a time: SYSTEM_DEFINED cross-region profiles (e.g. "us.amazon.nova-micro-v1:0") that many newer models require, and APPLICATION profiles the account created for cost tracking. Each inferenceProfileId works as the model id in Converse and Invoke Model; pass nextToken to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no |  | Type. Only profiles of this type. Leave empty for both. One of `"APPLICATION"`, `"SYSTEM_DEFINED"`. |
| `limit` | number | no |  | Limit. Maximum number of profiles to return (1–1000). Defaults to 50. |
| `nextToken` | string | no |  | Next Token. The nextToken from a previous call, to get the next page. |

Output fields:

- `inferenceProfiles`: Inference Profiles
- `inferenceProfiles[].inferenceProfileName`: Inference Profile Name
- `inferenceProfiles[].inferenceProfileArn`: Inference Profile ARN
- `inferenceProfiles[].models`: Models
- `inferenceProfiles[].models[].modelArn`: Model ARN
- `inferenceProfiles[].inferenceProfileId`: Inference Profile ID
- `inferenceProfiles[].status`: Status
- `inferenceProfiles[].type`: Type
- `inferenceProfiles[].description`: Description
- `inferenceProfiles[].createdAt`: Created At (datetime)
- `inferenceProfiles[].updatedAt`: Updated At (datetime)
- `count`: Count (number)
- `nextToken`: Next Token

### `amazon_bedrock_list_prompt_routers`

**List Prompt Routers.** Lists Amazon Bedrock prompt routers one page at a time: AWS default routers and custom ones the account created. A router picks the cheaper or stronger model per request; pass its promptRouterArn as the model id in Converse. Pass nextToken to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no |  | Type. Only routers of this type. Leave empty for both. One of `"custom"`, `"default"`. |
| `limit` | number | no |  | Limit. Maximum number of routers to return (1–1000). Defaults to 50. |
| `nextToken` | string | no |  | Next Token. The nextToken from a previous call, to get the next page. |

Output fields:

- `promptRouters`: Prompt Routers
- `promptRouters[].promptRouterName`: Prompt Router Name
- `promptRouters[].routingCriteria`: Routing Criteria
- `promptRouters[].routingCriteria.responseQualityDifference`: Response Quality Difference (number)
- `promptRouters[].promptRouterArn`: Prompt Router ARN
- `promptRouters[].models`: Models
- `promptRouters[].models[].modelArn`: Model ARN
- `promptRouters[].fallbackModel`: Fallback Model
- `promptRouters[].fallbackModel.modelArn`: Model ARN
- `promptRouters[].status`: Status
- `promptRouters[].type`: Type
- `promptRouters[].description`: Description
- `promptRouters[].createdAt`: Created At (datetime)
- `promptRouters[].updatedAt`: Updated At (datetime)
- `count`: Count (number)
- `nextToken`: Next Token

### `amazon_bedrock_list_enforced_guardrail_configurations`

**List Enforced Guardrail Configurations.** Lists the account-level enforced guardrail configurations for the connection's region: guardrails AWS applies automatically to every inference call in the account, on top of any guardrail a call names. An empty list means none is enforced. Read-only; this piece cannot change them. Pass nextToken to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `nextToken` | string | no |  | Next Token. The nextToken from a previous call, to get the next page. |

Output fields:

- `configurations`: Configurations
- `count`: Count (number)
- `nextToken`: Next Token

### `amazon_bedrock_create_prompt_version`

**Create Prompt Version.** Publishes a snapshot of an Amazon Bedrock prompt's working DRAFT as an immutable numbered version, taking the prompt id or ARN from Create Prompt or List Prompts. Returns the version number and the versioned ARN, which runs that exact version as the model id in Converse. Not idempotent: each call publishes a new version, even when the DRAFT has not changed. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `promptId` | string | yes |  | Prompt ID. The id or ARN of the prompt, from Create Prompt or List Prompts. |
| `description` | string | no |  | Description. What changed in this version. |

Output fields:

- `name`: Name
- `id`: ID
- `arn`: ARN
- `version`: Version
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `description`: Description
- `defaultVariant`: Default Variant
- `variants`: Variants
- `variants[].name`: Name
- `variants[].templateType`: Template Type
- `variants[].templateConfiguration`: Template Configuration
- `variants[].templateConfiguration.text`: Text
- `variants[].templateConfiguration.text.text`: Text
- `variants[].templateConfiguration.text.inputVariables`: Input Variables
- `variants[].templateConfiguration.text.inputVariables[].name`: Name
- `variants[].modelId`: Model ID
- `variants[].inferenceConfiguration`: Inference Configuration
- `variants[].inferenceConfiguration.text`: Text
- `variants[].inferenceConfiguration.text.temperature`: Temperature (number)
- `variants[].inferenceConfiguration.text.maxTokens`: Max Tokens (number)

### `amazon_bedrock_create_prompt`

**Create Prompt.** Creates a prompt in Amazon Bedrock Prompt Management as a working DRAFT with one text template; write its variables in single braces ({ticket}), which Bedrock stores as {{ticket}} and fills at run time. Returns its id and ARN: pass the ARN as the model id in Converse with promptVariables to run it, and use Create Prompt Version to publish an immutable version. Not idempotent: each call creates a new prompt, even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. A unique name for the prompt (letters, numbers, hyphens and underscores). |
| `description` | string | no |  | Description. What the prompt is for. |
| `template` | string | yes |  | Template. The prompt text. Write each variable in single braces, e.g. "Summarize this ticket in one line: {ticket}"; it is saved as Bedrock's {{ticket}}. |
| `modelId` | string | no |  | Model ID. The model the prompt runs on, a modelId from List Foundation Models or an inferenceProfileId. Required to run the prompt through Converse. |
| `maxTokens` | number | no |  | Max Tokens. The maximum number of tokens the model generates. |
| `temperature` | number | no |  | Temperature. Randomness between 0 and 1. |

Output fields:

- `name`: Name
- `id`: ID
- `arn`: ARN
- `version`: Version
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `description`: Description
- `defaultVariant`: Default Variant
- `variants`: Variants
- `variants[].name`: Name
- `variants[].templateType`: Template Type
- `variants[].templateConfiguration`: Template Configuration
- `variants[].templateConfiguration.text`: Text
- `variants[].templateConfiguration.text.text`: Text
- `variants[].templateConfiguration.text.inputVariables`: Input Variables
- `variants[].templateConfiguration.text.inputVariables[].name`: Name
- `variants[].modelId`: Model ID
- `variants[].inferenceConfiguration`: Inference Configuration
- `variants[].inferenceConfiguration.text`: Text
- `variants[].inferenceConfiguration.text.maxTokens`: Max Tokens (number)

### `amazon_bedrock_delete_prompt`

**Delete Prompt.** Permanently deletes an Amazon Bedrock prompt by the id or ARN from Create Prompt or List Prompts, with its DRAFT and every published version; give a version number from Create Prompt Version or List Prompts to delete only that version. There is no undo. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `promptId` | string | yes |  | Prompt ID. The id or ARN of the prompt, from Create Prompt or List Prompts. |
| `promptVersion` | string | no |  | Prompt Version. A published version number, e.g. "1", to delete only that version. Leave empty to delete the whole prompt. |

Output fields:

- `id`: ID

### `amazon_bedrock_get_prompt`

**Get Prompt.** Gets one Amazon Bedrock Prompt Management prompt by the id or ARN from Create Prompt or List Prompts: its variants with the template text (variables appear as {{name}}), model id, inference settings, default variant and version. Reads the working DRAFT unless a version number from Create Prompt Version or List Prompts is given. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `promptId` | string | yes |  | Prompt ID. The id or ARN of the prompt, from Create Prompt or List Prompts. |
| `promptVersion` | string | no |  | Prompt Version. A published version number, e.g. "1", from Create Prompt Version. Leave empty for the working DRAFT. |

Output fields:

- `name`: Name
- `id`: ID
- `arn`: ARN
- `version`: Version
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `description`: Description
- `defaultVariant`: Default Variant
- `variants`: Variants
- `variants[].name`: Name
- `variants[].templateType`: Template Type
- `variants[].templateConfiguration`: Template Configuration
- `variants[].templateConfiguration.text`: Text
- `variants[].templateConfiguration.text.text`: Text
- `variants[].templateConfiguration.text.inputVariables`: Input Variables
- `variants[].templateConfiguration.text.inputVariables[].name`: Name
- `variants[].modelId`: Model ID
- `variants[].inferenceConfiguration`: Inference Configuration
- `variants[].inferenceConfiguration.text`: Text
- `variants[].inferenceConfiguration.text.temperature`: Temperature (number)
- `variants[].inferenceConfiguration.text.maxTokens`: Max Tokens (number)

### `amazon_bedrock_list_prompts`

**List Prompts.** Lists Amazon Bedrock Prompt Management prompts one page at a time, with each prompt's id, ARN, name and version; given a prompt id from Create Prompt or this list, lists that prompt's DRAFT and published versions instead. The id is what Get Prompt, Update Prompt, Create Prompt Version and Delete Prompt take, and the ARN runs the prompt as the model id in Converse. Pass nextToken to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `promptId` | string | no |  | Prompt ID. The id or ARN of a prompt, from Create Prompt or List Prompts, to list its versions. Leave empty to list all prompts. |
| `limit` | number | no |  | Limit. Maximum number of prompts to return (1–1000). Defaults to 50. |
| `nextToken` | string | no |  | Next Token. The nextToken from a previous call, to get the next page. |

Output fields:

- `prompts`: Prompts
- `prompts[].name`: Name
- `prompts[].id`: ID
- `prompts[].arn`: ARN
- `prompts[].version`: Version
- `prompts[].createdAt`: Created At (datetime)
- `prompts[].updatedAt`: Updated At (datetime)
- `prompts[].description`: Description
- `count`: Count (number)
- `nextToken`: Next Token

### `amazon_bedrock_optimize_prompt`

**Optimize Prompt.** Has Amazon Bedrock analyze a prompt and rewrite it for a target model, returning the optimized prompt text and the analysis behind it. The target is a modelId from List Foundation Models that supports prompt optimization; the result can be saved with Create Prompt or Update Prompt. Not idempotent: each call bills a new, non-deterministic rewrite. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `prompt` | string | yes |  | Prompt. The prompt text to optimize. |
| `targetModelId` | string | yes |  | Target Model ID. The modelId from List Foundation Models to optimize the prompt for, e.g. "anthropic.claude-3-5-sonnet-20240620-v1:0". |

Output fields:

- `optimizedPrompt`: Optimized Prompt
- `analysis`: Analysis

### `amazon_bedrock_update_prompt`

**Update Prompt.** Updates the working DRAFT of an Amazon Bedrock prompt, by the id or ARN from Create Prompt or List Prompts; only the fields you set change, and the template, model and inference settings apply to its default variant. Write template variables in single braces ({ticket}), which Bedrock stores as {{ticket}}. Published versions never change: use Create Prompt Version afterwards to publish the new DRAFT. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `promptId` | string | yes |  | Prompt ID. The id or ARN of the prompt, from Create Prompt or List Prompts. |
| `name` | string | no |  | Name. A new unique name for the prompt (letters, numbers, hyphens and underscores). |
| `description` | string | no |  | Description. A new description of what the prompt is for. |
| `template` | string | no |  | Template. The new prompt text, replacing the current one. Write each variable in single braces, e.g. "Summarize this ticket in one line: {ticket}"; it is saved as Bedrock's {{ticket}}. |
| `modelId` | string | no |  | Model ID. The model the prompt runs on, a modelId from List Foundation Models or an inferenceProfileId. |
| `maxTokens` | number | no |  | Max Tokens. The maximum number of tokens the model generates. |
| `temperature` | number | no |  | Temperature. Randomness between 0 and 1. |

Output fields:

- `name`: Name
- `id`: ID
- `arn`: ARN
- `version`: Version
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `description`: Description
- `defaultVariant`: Default Variant
- `variants`: Variants
- `variants[].name`: Name
- `variants[].templateType`: Template Type
- `variants[].templateConfiguration`: Template Configuration
- `variants[].templateConfiguration.text`: Text
- `variants[].templateConfiguration.text.text`: Text
- `variants[].templateConfiguration.text.inputVariables`: Input Variables
- `variants[].templateConfiguration.text.inputVariables[].name`: Name
- `variants[].modelId`: Model ID
- `variants[].inferenceConfiguration`: Inference Configuration
- `variants[].inferenceConfiguration.text`: Text
- `variants[].inferenceConfiguration.text.temperature`: Temperature (number)
- `variants[].inferenceConfiguration.text.maxTokens`: Max Tokens (number)

### `amazon_bedrock_create_session_invocation`

**Create Session Invocation.** Creates an invocation in an ACTIVE Amazon Bedrock session (sessionId or sessionArn from Create Session or List Sessions); an invocation groups the steps of one interaction. Returns the invocationId that Put Session Invocation Step takes. Not idempotent: each call creates a new invocation. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |
| `description` | string | no |  | Description. What this interaction is about, e.g. "User asking about weather in Seattle". |
| `invocationId` | string | no |  | Invocation ID. A UUID to use as the invocation id. Leave empty to let Bedrock generate one. |

Output fields:

- `invocationId`: Invocation ID

### `amazon_bedrock_create_session`

**Create Session.** Creates an Amazon Bedrock session, a server-side store for one conversation's state that later steps add invocations and steps to (Create Session Invocation, Put Session Invocation Step). Returns the sessionId the other session actions take; the session stays ACTIVE until End Session. Not idempotent: each call creates a new session. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `metadata` | object | no |  | Metadata. Key-value pairs to store with the session, e.g. {"userId": "123"}. Values are stored as text. |

Output fields:

- `sessionId`: Session ID
- `sessionArn`: Session ARN
- `sessionStatus`: Session Status
- `createdAt`: Created At (datetime)

### `amazon_bedrock_delete_session`

**Delete Session.** Permanently deletes an Amazon Bedrock session (sessionId or sessionArn from Create Session or List Sessions) with all its invocations and steps; this cannot be undone. Bedrock rejects an ACTIVE session, so call End Session first; use End Session alone to keep the history readable. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |

### `amazon_bedrock_end_session`

**End Session.** Ends an Amazon Bedrock session (sessionId or sessionArn from Create Session or List Sessions), setting its status to ENDED: its invocations and steps stay readable but nothing more can be added. Pick it over Delete Session to keep the history; a session must be ended before Delete Session can remove it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |

Output fields:

- `sessionId`: Session ID
- `sessionArn`: Session ARN
- `sessionStatus`: Session Status

### `amazon_bedrock_get_session_invocation_step`

**Get Session Invocation Step.** Gets one invocation step of an Amazon Bedrock session with its full payload of text and image content blocks. Takes the sessionId from Create Session or List Sessions, the invocationId from Create Session Invocation or List Session Invocations, and the invocationStepId from Put Session Invocation Step or List Session Invocation Steps. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |
| `invocationId` | string | yes |  | Invocation ID. The invocationId returned by Create Session Invocation or List Session Invocations. |
| `invocationStepId` | string | yes |  | Invocation Step ID. The invocationStepId returned by Put Session Invocation Step or List Session Invocation Steps. |

Output fields:

- `invocationStep`: Invocation Step
- `invocationStep.sessionId`: Session ID
- `invocationStep.invocationId`: Invocation ID
- `invocationStep.invocationStepId`: Invocation Step ID
- `invocationStep.invocationStepTime`: Invocation Step Time (datetime)
- `invocationStep.payload`: Payload
- `invocationStep.payload.contentBlocks`: Content Blocks
- `invocationStep.payload.contentBlocks[].text`: Text

### `amazon_bedrock_get_session`

**Get Session.** Gets one Amazon Bedrock session by the sessionId or sessionArn from Create Session or List Sessions: its status (ACTIVE, ENDED or EXPIRED), metadata, encryption key and timestamps. Use List Session Invocations to read what the session stored. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |

Output fields:

- `sessionId`: Session ID
- `sessionArn`: Session ARN
- `sessionStatus`: Session Status
- `createdAt`: Created At (datetime)
- `lastUpdatedAt`: Last Updated At (datetime)
- `sessionMetadata`: Session Metadata

### `amazon_bedrock_list_session_invocation_steps`

**List Session Invocation Steps.** Lists the invocation steps of an Amazon Bedrock session (sessionId from Create Session or List Sessions) one page at a time, optionally only those of one invocationId from Create Session Invocation or List Session Invocations. Returns step summaries without payloads; read a step's content with Get Session Invocation Step and pass nextToken to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |
| `invocationId` | string | no |  | Invocation ID. Only steps of this invocation: an invocationId from Create Session Invocation or List Session Invocations. Leave empty for every step in the session. |
| `limit` | number | no |  | Limit. Maximum number of results to return (1–1000). Defaults to 50. |
| `nextToken` | string | no |  | Next Token. The nextToken from a previous call, to get the next page. |

Output fields:

- `invocationSteps`: Invocation Steps
- `invocationSteps[].sessionId`: Session ID
- `invocationSteps[].invocationId`: Invocation ID
- `invocationSteps[].invocationStepId`: Invocation Step ID
- `invocationSteps[].invocationStepTime`: Invocation Step Time (datetime)
- `count`: Count (number)
- `nextToken`: Next Token

### `amazon_bedrock_list_session_invocations`

**List Session Invocations.** Lists the invocations of one Amazon Bedrock session (sessionId or sessionArn from Create Session or List Sessions) one page at a time. Each invocationId works in List Session Invocation Steps and Put Session Invocation Step; pass nextToken to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |
| `limit` | number | no |  | Limit. Maximum number of results to return (1–1000). Defaults to 50. |
| `nextToken` | string | no |  | Next Token. The nextToken from a previous call, to get the next page. |

Output fields:

- `invocations`: Invocations
- `invocations[].sessionId`: Session ID
- `invocations[].invocationId`: Invocation ID
- `invocations[].createdAt`: Created At (datetime)
- `count`: Count (number)
- `nextToken`: Next Token

### `amazon_bedrock_list_sessions`

**List Sessions.** Lists the Amazon Bedrock sessions in the account and region one page at a time, each with its sessionId, sessionArn, status and timestamps. The sessionId works in every other session action; pass nextToken to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of results to return (1–1000). Defaults to 50. |
| `nextToken` | string | no |  | Next Token. The nextToken from a previous call, to get the next page. |

Output fields:

- `sessions`: Sessions
- `sessions[].sessionId`: Session ID
- `sessions[].sessionArn`: Session ARN
- `sessions[].sessionStatus`: Session Status
- `sessions[].createdAt`: Created At (datetime)
- `sessions[].lastUpdatedAt`: Last Updated At (datetime)
- `count`: Count (number)
- `nextToken`: Next Token

### `amazon_bedrock_put_session_invocation_step`

**Put Session Invocation Step.** Stores one step (text and/or images) in an invocation of an ACTIVE Amazon Bedrock session; takes the sessionId from Create Session or List Sessions and the invocationId from Create Session Invocation or List Session Invocations. Set Text for a plain text step; at least one of Text and Content Blocks is required. Not idempotent: without an Invocation Step ID each call adds a new step. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |
| `invocationId` | string | yes |  | Invocation ID. The invocationId returned by Create Session Invocation or List Session Invocations. |
| `text` | string | no |  | Text. The text to store as this step. Sent as the first content block. |
| `contentBlocks` | JSON | no |  | Content Blocks. Advanced: more content blocks as a JSON array, sent after Text. Each is {"text": "..."} or {"image": {"format": "png" \| "jpeg" \| "gif" \| "webp", "source": {"s3Location": {"uri": "s3://bucket/key"}}}}; use {"bytes": "<base64>"} as the source for inline images. |
| `invocationStepTime` | ISO date-time string | no |  | Step Time. When the step happened. Defaults to now. |
| `invocationStepId` | string | no |  | Invocation Step ID. A UUID to use as the step id. Leave empty to let Bedrock generate one. |

Output fields:

- `invocationStepId`: Invocation Step ID

### `amazon_bedrock_update_session`

**Update Session.** Replaces the whole metadata map of an Amazon Bedrock session (sessionId or sessionArn from Create Session or List Sessions): keys you leave out are removed, so read the current sessionMetadata with Get Session and send every key to keep. Values are stored as text. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sessionId` | string | yes |  | Session ID. The sessionId or sessionArn returned by Create Session or List Sessions. |
| `metadata` | object | yes |  | Metadata. The full set of key-value pairs to store with the session, e.g. {"userId": "123"}. Replaces the existing metadata. Values are stored as text. |

Output fields:

- `sessionId`: Session ID
- `sessionArn`: Session ARN
- `sessionStatus`: Session Status
- `createdAt`: Created At (datetime)

### `amazon_bedrock_get_model_invocation_logging_configuration`

**Get Model Invocation Logging Configuration.** Reads the connected AWS account's Amazon Bedrock model invocation logging settings for the connection's region: whether prompts and responses are logged, to which CloudWatch log group or S3 bucket, and which data types (text, image, embedding, video). loggingConfig is absent when logging is off. Read-only; this piece cannot change the setting. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `loggingConfig`: Logging Config

### `custom_api_call`

**Custom API Call.** Makes an arbitrary AWS SigV4-signed HTTP request to a chosen Bedrock endpoint - the Bedrock control plane, Bedrock Runtime, Bedrock Agent control plane, or Bedrock Agent Runtime - with your own method, path, query parameters, headers, and JSON body, optionally returning errors as output instead of failing the step. Use as an escape hatch for Bedrock operations this piece does not wrap, such as knowledge bases, guardrails, or agent invocation. Requires the service and path to match the AWS Bedrock API reference for the connected region. Idempotency depends on the call made: GET reads are safe to repeat, while model invocations and mutating writes are not. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `service` | string | yes | `"bedrock"` | Service. Select the AWS Bedrock service endpoint to call. Use "Bedrock" for control plane operations (e.g., ListFoundationModels) and "Bedrock Runtime" for inference operations (e.g., InvokeModel). One of `"bedrock"`, `"bedrock-runtime"`, `"bedrock-agent"`, `"bedrock-agent-runtime"`. |
| `method` | string | yes | `"GET"` | Method. HTTP method for the request. Use GET to fetch data, POST/PUT to create or update, DELETE to remove. One of `"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, `"HEAD"`. |
| `path` | string | yes | `"/foundation-models"` | Path. The API path (e.g., /foundation-models, /model/{modelId}/invoke). See the AWS Bedrock API Reference for available endpoints. |
| `headers` | object | no |  | Headers. Additional headers to include. Authorization headers are automatically added via AWS Signature V4. |
| `queryParams` | object | no |  | Query Parameters. Query parameters to include in the request URL. |
| `body` | JSON | no |  | Body. JSON body for POST/PUT requests. |
| `failsafe` | boolean | no | `false` | Return Error as Output. When enabled, errors (e.g. 4xx/5xx responses) are returned as output instead of stopping the flow. Useful when you want to handle errors in a later step. |
| `timeout` | number | no | `30` | Timeout (in seconds). How long to wait for a response before the request is cancelled. Defaults to 30 seconds. |
