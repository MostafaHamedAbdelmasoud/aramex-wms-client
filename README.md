# aramex-wms-client

A TypeScript client for integrating with the **Aramex WMS SOAP API**, built to handle the full order fulfillment lifecycle in production e-commerce environments.

## What It Does

Covers the complete 3PL integration surface:

- **ASN (Advanced Shipping Notice)** — inbound stock sync
- **Sales Orders** — importSO, updateSO, InquirySO
- **Cancellations & Returns** — full lifecycle handling
- **Webhooks** — inbound event processing with typed payloads
- **Delivery status codes** — mapped and typed for downstream use

## Architecture
AramexClientFactory     → instantiates clients per credentials/environment

AramexClient            → core SOAP request handler (TLS-aware)

AramexCredentialsStore  → credential management per tenant

AramexLogService        → structured logging for all WMS operations

strategies/             → operation strategies (importASN, importSO, etc.)

services/               → business logic layer

webhooks/               → inbound webhook handlers

types.ts                → full TypeScript type definitions for all payloads

validation.ts           → payload validation before dispatch

deliveryStatusCodes.ts  → Aramex status code mappings

## Key Design Decisions

- **Factory pattern** for multi-tenant client instantiation
- **Strategy pattern** per WMS operation — each operation is isolated and independently testable
- **Typed throughout** — all Aramex request/response payloads have explicit TypeScript interfaces
- **TLS handling** — explicit TLS version configuration to avoid Aramex's .NET endpoint defaulting to TLS 1.0

## Context

Built during production integration to enable 3PL fulfillment via Aramex WMS.

## Stack

TypeScript · SOAP/WSDL · Node.js
