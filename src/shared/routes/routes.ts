import { createElement, type ComponentType } from "react";
import type { RouteObject } from "react-router-dom";
import NotFoundPage from "../components/common/Fallback/NotFoundPage";

import {
  AddDocumentPage,
  AddStafPage,
  ChatLogDetailPage,
  ChatLogPage,
  CompanyProfilePage,
  DashboardAdminPage,
  InvoicePage,
  ManageDocumentsPage,
  ManageStaffPage,
  PaymentSuccessPage,
  SelectSubcriptionPage,
  SubscriptionPage,
  SubscriptionRequestPage,
} from "../../features/dashboard/pages/admin";

import {
  CreateAdminCompanyPage,
  CreateCompanyPage,
  DashboardSuperadminPage,
  LogAuditPage,
  ManageCompanyPage,
  ManageTransactionPage,
  SettingsPage,
} from "../../features/dashboard/pages/superadmin";

import {
  CompanyLoginPage,
  CompanyRegisterPage,
  EmployeeLoginPage,
  FillCompanyBiodataPage,
  ResetPasswordPage,
  ResetPasswordSendEmailPage,
  SuperadminLoginPage,
  VerifiedAccountPage,
} from "../../features/auth/pages";

import {
  AiChatPage,
  AiConversationPage,
  FAQPage,
} from "../../features/aiChat/pages";

import { HomePage } from "../../features/home/page";

const page = (Component: ComponentType) => createElement(Component);

export const routes: RouteObject[] = [
  {
    path: "/",
    element: page(HomePage),
  },
  {
    path: "/auth",
    children: [
      { path: "company-employe/login", element: page(EmployeeLoginPage) },
      { path: "company-admin/login", element: page(CompanyLoginPage) },
      { path: "company-admin/register", element: page(CompanyRegisterPage) },
      { path: "admin/login", element: page(SuperadminLoginPage) },
      { path: "reset-password", element: page(ResetPasswordPage) },
      {
        path: "reset-password-send-email",
        element: page(ResetPasswordSendEmailPage),
      },
      { path: "account-verified", element: page(VerifiedAccountPage) },
      { path: "fill-biodata", element: page(FillCompanyBiodataPage) },
    ],
  },
  {
    path: "/admin",
    children: [
      { path: "dashboard", element: page(DashboardAdminPage) },
      {
        path: "manage-documents",
        children: [
          { index: true, element: page(ManageDocumentsPage) },
          { path: "create", element: page(AddDocumentPage) },
          { path: "edit", element: page(AddDocumentPage) },
        ],
      },
      {
        path: "chat-log",
        children: [
          { index: true, element: page(ChatLogPage) },
          {
            path: "detail/:conversationId",
            element: page(ChatLogDetailPage),
          },
        ],
      },
      {
        path: "manage-staff",
        children: [
          { index: true, element: page(ManageStaffPage) },
          { path: "create", element: page(AddStafPage) },
          { path: "edit", element: page(AddStafPage) },
        ],
      },
      { path: "company-profile", element: page(CompanyProfilePage) },
      {
        path: "subcription",
        children: [
          { index: true, element: page(SubscriptionPage) },
          { path: "select-sub", element: page(SelectSubcriptionPage) },
          { path: "sub-req", element: page(SubscriptionRequestPage) },
          { path: "payment-success", element: page(PaymentSuccessPage) },
          { path: "invoice", element: page(InvoicePage) },
        ],
      },
    ],
  },
  {
    path: "/superadmin",
    children: [
      { path: "dashboard", element: page(DashboardSuperadminPage) },
      { path: "log-audit", element: page(LogAuditPage) },
      {
        path: "manage-company",
        children: [
          { index: true, element: page(ManageCompanyPage) },
          { path: "create", element: page(CreateAdminCompanyPage) },
          { path: "edit/:id", element: page(CreateAdminCompanyPage) },
        ],
      },
      {
        path: "manage-admin-company",
        children: [
          { index: true, element: page(ManageCompanyPage) },
          { path: "create", element: page(CreateCompanyPage) },
          { path: "edit/:id", element: page(CreateCompanyPage) },
          { path: "details/:id", element: page(CreateCompanyPage) },
        ],
      },
      { path: "settings", element: page(SettingsPage) },
      {
        path: "manage-transaction",
        element: page(ManageTransactionPage),
      },
    ],
  },
  {
    path: "/chat",
    children: [
      { index: true, element: page(AiChatPage) },
      {
        path: "conversation/:conversationId",
        element: page(AiConversationPage),
      },
      { path: "faq", element: page(FAQPage) },
    ],
  },
  { path: "*", element: page(NotFoundPage) },
];
