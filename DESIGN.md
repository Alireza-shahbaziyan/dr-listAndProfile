# Doctor Page Application – Design Overview

This document provides an up-to-date overview of the architecture, component structure, and design principles of the **Doctor Page** React application, based on the current source code and project organization.

---

## 🎯 Purpose

A responsive web platform for browsing, filtering, and viewing detailed doctor profiles, reviews, specializations, and insurance information, optimized for both desktop and mobile devices.

---

## 🗂️ Project Structure

```
root/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── Pages/
│   │   ├── Doctor.jsx
│   │   ├── DoctorsList.jsx
│   │   └── MobileDoctor.jsx
│   ├── components/
│   │   ├── DoctorProfile.jsx
│   │   ├── DoctorsList.jsx
│   │   ├── NavbarMain.jsx
│   │   ├── Pagination.jsx
│   │   ├── InsuranceSearch.jsx
│   │   ├── skillsSection.jsx
│   │   ├── ... (and subfolders for Review, DoctorExpertise, LocationCard, Footer, QuestionsComponents)
│   ├── DoctorListCmps/
│   │   ├── Filters/
│   │   ├── SortBar/
│   │   ├── DoctorCard/
│   │   ├── DoctorGrid/
│   │   ├── DoctorsMap/
│   │   └── ...
│   ├── MobileComponents/
│   │   ├── Header/
│   │   ├── MiddleBar/
│   │   ├── MobileModal/
│   │   ├── MobilePageCmp/
│   │   ├── Review/
│   │   ├── Appointments/
│   │   └── ...
│   ├── app/
│   │   └── features/slices/doctorsSlice.js
│   ├── utils/
│   │   ├── useIsMobile.js
│   │   ├── filterDoctors.js
│   │   └── ...
│   ├── styles/
│   │   └── globals.css
│   └── ...
├── public/
├── package.json
├── tailwind.config.js
└── ...
```

---

## 🎨 Design System

- **Styling:** Tailwind CSS v4, with custom utility classes and animations.
- **Icons:** Lucide React (planned for theme toggle).
- **Responsiveness:** Mobile-first, with adaptive layouts using the `useIsMobile` custom hook.
- **Theme:** Dark and light mode, persisted in `localStorage` and applied via root HTML class.

---

## 🧱 Component Architecture

### Main Pages

- **DoctorsList** (`/`):
  - Lists doctors with filters, sorting, and map view.
  - Components: `NavbarMain`, `Filters`, `SortOptions`, `DoctorGrid`, `DoctorsMap`, `LoadMoreButton`, etc.
- **Doctor** (`/doctor-profile`, desktop):
  - Detailed doctor profile with info, reviews, expertise, insurance, and more.
  - Components: `DoctorProfile`, `DoctorInfo`, `LocationCard`, `DoctorExpertise`, `DoctorReviews`, `Review`, `InsuranceSearch`, `skillsSection`, `QuestionsDocter`, `Footer`, etc.
- **MobileDoctor** (`/doctor-profile`, mobile):
  - Mobile-optimized profile with modal-based navigation and actions.
  - Components: `Header`, `MiddleBar`, `MobileModal`, `ModalContentSwitcher`, `ModalActionButton`, `ReviewSubmitButton`, etc.

### Shared & Utility Components

- **NavbarMain, NavbarChain, NavbarPage:** Navigation and breadcrumbs.
- **Pagination:** List pagination controls.
- **InsuranceSearch:** Search/filter by insurance.
- **skillsSection:** Display doctor specializations/tags.
- **Footer:** App footer and support info.
- **QuestionsComponents:** Q&A and related UI.
- **DoctorListCmps:** Modular components for doctor listing, filtering, sorting, and map integration.
- **MobileComponents:** Mobile-specific UI, modal logic, and review/appointment flows.
- **utils/useIsMobile.js:** Custom hook for responsive logic.

---

## 🗺️ Routing & State

- **Routing:**
  - React Router DOM v7.
  - `/` → `DoctorsList` (all devices)
  - `/doctor-profile` → `Doctor` (desktop) or `MobileDoctor` (mobile, via `useIsMobile`)
- **State Management:**
  - Redux Toolkit slice (`app/features/slices/doctorsSlice.js`) for doctors, skills, and services.
  - Local state for UI (e.g., modal, theme, visible reviews).

---

## 📱 Responsiveness & Mobile Logic

- **useIsMobile:**
  - Detects viewport width (default breakpoint: 768px).
  - Used to switch between desktop and mobile page components.
- **MobileDoctor:**
  - Modal-based navigation for profile sections (about, reviews, appointments, etc.).
  - State variables: `modalSize`, `mainModalSize`, `selectItem`, `visibleReviews`.
  - `ModalContentSwitcher` and `ModalActionButton` are stateless and reusable.

---

## 🧩 Theme Support

- Theme stored in React state and `localStorage`.
- Applied via root HTML class (`dark`/`light`).
- Theme toggle UI is planned (Lucide icons), currently commented out.

---

## 🧪 Extensibility & Future Enhancements

- Activate and style the theme toggle button.
- Add multi-language (i18n) support.
- Implement doctor appointment booking.
- Enhance accessibility (a11y) and error handling.
- Improve loading states and API integration.
- Add dark mode transition animations.

---

## 📚 References

- See `src/Pages/`, `src/components/`, `src/DoctorListCmps/`, and `src/MobileComponents/` for detailed component implementations.
- Utilities and hooks: `src/utils/`
- State management: `src/app/features/slices/doctorsSlice.js`
- Styling: `src/styles/globals.css`, `tailwind.config.js` 