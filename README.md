# Aafno

## Community Powered Lost and Found Platform for Nepal

Aafno, meaning "own" or "yours" in Nepali, is a community powered lost and found platform designed specifically for Nepal.

Aafno provides a structured alternative to informal lost and found posts on social media. Users can report lost or found items, submit claims, verify ownership through private information, securely complete handoffs, and reward honest finders through partner vouchers.

**Team:** Dal Bhat Power
**Project Type:** Hackathon Project

## Problem Statement

Finding a lost item in Nepal is often difficult because there is no centralized platform dedicated to lost and found services.

People commonly depend on Facebook groups, Messenger groups, word of mouth, or physical notices. These methods have several limitations.

1. There is no centralized and structured platform.
2. There is no reliable mechanism for verifying ownership.
3. Finders have little incentive to return valuable items.
4. Sharing personal information publicly creates privacy concerns.
5. There is no structured process for claims, verification, and handoff.

## Our Solution

Aafno addresses these challenges through a structured recovery process.

```text
Report
   ↓
Discover
   ↓
Claim
   ↓
Verify
   ↓
Connect
   ↓
Handoff
   ↓
Reward
```

The platform combines community participation, private verification, controlled communication, handoff confirmation, and reward incentives.

## How It Works

Aafno supports two types of listings: Lost and Found.

### Lost Item Flow

```text
Owner loses an item
        ↓
Owner creates a Lost listing
        ↓
Owner adds a private verification detail
        ↓
Listing becomes visible on Browse
        ↓
Finder discovers the listing
        ↓
Finder submits a claim
        ↓
Finder provides an identifying detail
        ↓
Owner reviews the claim
        ↓
Owner verifies or rejects the claim
        ↓
Contact information is revealed after verification
        ↓
Owner and finder arrange the handoff
        ↓
Both confirm the handoff
        ↓
Item is marked as completed
        ↓
Finder receives a reward voucher
        ↓
Completed data is automatically deleted after 24 hours
```

### Found Item Flow

```text
Finder discovers an item
        ↓
Finder creates a Found listing
        ↓
Finder adds a private verification detail
        ↓
Listing becomes visible on Browse
        ↓
Owner discovers the listing
        ↓
Owner submits a claim
        ↓
Owner provides an identifying detail
        ↓
Finder reviews the claim
        ↓
Finder verifies or rejects the claim
        ↓
Contact information is revealed after verification
        ↓
Owner and finder arrange the handoff
        ↓
Both confirm the handoff
        ↓
Item is marked as completed
        ↓
Finder receives a reward voucher
        ↓
Completed data is automatically deleted after 24 hours
```

## Ownership Verification

Trust is a core component of Aafno.

When creating a listing, the poster provides a private verification detail that is not displayed publicly.

For example, a listing may publicly state:

```text
Item: iPhone 15
Color: Black
Location: Kathmandu Mall
```

The poster may privately specify:

```text
A small scratch beside the camera and a specific wallpaper
```

When someone claims the item, they must provide an identifying detail. The poster compares the submitted information with their private verification detail.

The poster can then choose:

```text
Match and Verify
No Match and Reject
```

Contact information is revealed only after successful verification.

This approach helps prevent fraudulent claims while keeping sensitive information private.

## Item Status Lifecycle

Each item follows a defined lifecycle.

```text
Open
  ↓
Claim Verified
  ↓
Waiting for Claim
or
Waiting for Claimant
  ↓
Handoff Confirmed
  ↓
Completed
  ↓
Automatic Deletion After 24 Hours
```

### Status Definitions

| Status                 | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `open`                 | Item is available for matching                              |
| `waiting_for_claim`    | A claim for a lost item has been verified                   |
| `waiting_for_claimant` | A claim for a found item has been verified                  |
| `completed`            | Both parties have confirmed the handoff                     |
| Deleted                | Completed item data has passed the 24 hour retention period |

## Reward System

Aafno introduces an incentive mechanism for people who return found items.

After a successful handoff, the finder receives a reward voucher. The voucher can be redeemed through participating local businesses.

```text
Successful Handoff
        ↓
Reward Generated
        ↓
QR Voucher
        ↓
Finder Redeems Reward
        ↓
Local Business Gains Customer Engagement
```

This creates value for three groups.

**Owner:** Recovers their lost property.

**Finder:** Receives a reward for helping return the item.

**Local Business:** Gains visibility and potential customers through reward partnerships.

## Target Market

### Primary Target

Our initial target market is students and young adults, particularly university and college communities.

Commonly lost items include phones, wallets, identification cards, keys, bags, earphones, chargers, books, and other personal belongings.

Educational institutions also provide a concentrated community where lost and found items can be matched efficiently.

### Secondary Target

Aafno can later serve:

1. Schools and universities
2. Corporate offices
3. Airports
4. Transportation services
5. Hotels
6. Shopping malls
7. Event venues
8. Public institutions

## Go To Market Strategy

Aafno will initially focus on concentrated communities rather than attempting nationwide adoption immediately.

### Phase 1: Campus Adoption

The first stage focuses on universities and colleges.

Acquisition channels include campus ambassadors, student communities, social media, student clubs, QR based promotion, and referrals.

### Phase 2: Institutional Partnerships

Aafno can partner with universities, companies, hotels, malls, transportation providers, and event organizers.

These organizations can become trusted entry points for their communities.

### Phase 3: City Expansion

After establishing strong adoption within individual communities, Aafno can expand across cities.

```text
Campus
  ↓
Multiple Campuses
  ↓
City
  ↓
Multiple Cities
  ↓
Nationwide Nepal
```

### Phase 4: SaaS Expansion

Organizations can subscribe to Aafno for dedicated lost and found management systems, administrative dashboards, analytics, moderation, and organization specific features.

## SaaS Business Model

Aafno can evolve from a community platform into a B2B2C SaaS solution.

### Community Platform

Individual users can access core functionality such as reporting lost and found items, browsing listings, submitting claims, verifying ownership, and completing handoffs.

### Institutional SaaS

Organizations can subscribe to premium features including:

1. Private organizational lost and found portals
2. Administrative dashboards
3. Organization specific listings
4. Analytics and reporting
5. Moderation tools
6. Automated notifications
7. User management
8. Institutional verification

Potential customers include universities, schools, offices, hotels, malls, transportation companies, airports, and other large institutions.

## Building User Trust

Trust is fundamental to the Aafno platform.

Aafno builds trust through several mechanisms.

### Private Verification

Sensitive ownership information is not publicly displayed.

### Verification Before Contact

Contact information is revealed only after a claim has been successfully verified.

### Authentication

Users must authenticate before participating in the platform.

### Handoff Confirmation

Both participants confirm that the item has been successfully returned.

### Automatic Data Deletion

Completed item information is automatically deleted after 24 hours.

### Institutional Partnerships

As the platform grows, partnerships with trusted institutions can provide additional credibility and verification.

## Technology Stack

| Layer                | Technology               | Purpose                          |
| -------------------- | ------------------------ | -------------------------------- |
| Frontend             | React 19                 | User interface                   |
| Build Tool           | Vite 8                   | Development and production build |
| Styling              | Tailwind CSS v4          | Interface styling                |
| Routing              | React Router DOM v7      | Client side routing              |
| Backend              | Firebase                 | Backend infrastructure           |
| Database             | Cloud Firestore          | Application data                 |
| Authentication       | Firebase Authentication  | User authentication              |
| Storage              | Firebase Storage         | Item image storage               |
| Serverless Functions | Firebase Cloud Functions | Automated backend operations     |
| Runtime              | Node.js                  | Cloud Functions runtime          |
| QR Codes             | `qrcode.react`           | Reward voucher QR codes          |

## Firebase Services

### Cloud Firestore

Firestore is used to store application data including users, items, claims, rewards, item status, and handoff information.

### Firebase Authentication

Firebase Authentication handles user registration and authentication.

The current implementation supports email and password authentication.

### Firebase Storage

Firebase Storage is used for item photographs.

Images are restricted to image formats with a maximum upload size of 5 MB.

### Firebase Cloud Functions

Cloud Functions handle server side operations that do not need to run directly in the client.

A key function is:

```text
cleanupCompletedItems
```

This function removes completed item data after the 24 hour retention period.

## High Level Architecture

```text
                    User
                     │
                     ↓
              React Frontend
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
 Authentication   Firestore    Storage
        │            │            │
        └────────────┼────────────┘
                     ↓
            Firebase Functions
                     │
                     ↓
             Automated Cleanup
```

## Core Features

### Lost Item Reporting

Users can create structured reports for items they have lost.

### Found Item Reporting

Users can report items they have found and provide information that can help the owner identify them.

### Browse

Users can browse active lost and found listings.

### Claim System

Users can submit claims for relevant listings.

### Private Verification

Listing creators can provide private information that is used to verify ownership.

### Claim Verification

The listing creator can approve or reject a claim based on the submitted identifying information.

### Controlled Contact Sharing

Contact information becomes available after successful verification.

### Handoff Confirmation

Both participants confirm the successful transfer of the item.

### Reward Vouchers

Successful finders can receive reward vouchers.

### QR Code Rewards

Reward vouchers can be represented through QR codes.

### Automatic Data Cleanup

Completed item data is automatically removed after the defined 24 hour retention period.

## Privacy

Aafno follows a simple principle:

> Show enough information to help people find an item, but not enough information to make fraudulent ownership claims easy.

Verification details are kept private and are used only during the claim verification process.

After an item is successfully returned, its completed data is automatically removed after 24 hours.

## Example Use Case

A student loses an iPhone near a shopping mall.

The student creates a Lost listing on Aafno and adds a private verification detail.

Later, someone finds the phone and discovers the listing.

The finder submits a claim and provides an identifying detail.

The owner compares the response with the private information they provided.

If the information matches, the owner verifies the claim.

The contact information is then revealed so both parties can arrange the handoff.

After the phone is returned, both parties confirm the handoff.

The item is marked as completed and the finder receives a reward voucher.

After 24 hours, the completed item data is automatically deleted.

## Future Roadmap

### AI Powered Matching

Future versions can introduce intelligent matching using:

1. Item category
2. Location
3. Date and time
4. Item description
5. Uploaded images
6. Image similarity
7. Description similarity

This could allow Aafno to automatically recommend potential matches between lost and found reports.

### Institutional Dashboard

Organizations could receive dedicated dashboards for managing their internal lost and found operations.

Potential features include:

1. Administrative controls
2. Organization verification
3. Analytics
4. Moderation
5. User management
6. Organization specific listings
7. Notifications

### Nepal Wide Network

The long term goal is to connect lost and found communities across Nepal.

```text
Schools
Universities
Businesses
Transportation
Hotels
Airports
Public Institutions
        ↓
      Aafno
```

## Social Impact

Aafno aims to make returning lost belongings easier and more trustworthy.

The platform can help:

1. Increase successful item recoveries
2. Reduce the time required to locate lost belongings
3. Encourage honest behavior through rewards
4. Create stronger community connections
5. Provide organizations with structured lost and found management
6. Support local businesses through reward partnerships

## Vision

Our vision is to build the trusted lost and found infrastructure for Nepal.

Today, someone who loses an item may have to post across multiple social media groups and wait for someone to respond.

With Aafno:

```text
Lost something?
Report it on Aafno.

Found something?
Return it through Aafno.
```

## Team

### Dal Bhat Power

A four member hackathon team focused on building practical technology for local community problems.

## Project Status

Aafno is currently developed as a hackathon project and represents the foundation for a scalable community and institutional lost and found platform.

## License

This project was created as a hackathon project by Team Dal Bhat Power.

---

# Aafno

**Find what is yours. Return what isn't.**

Built for Nepal, powered by community.
