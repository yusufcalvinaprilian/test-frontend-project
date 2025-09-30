import React, { useState } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { HelpCircle, Search, MessageCircle, Mail, Phone, BookOpen, Video, FileText, ChevronDown, ChevronRight, ExternalLink, Clock, User, Tag } from "lucide-react";

const HelpSupport = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [expandedFaq, setExpandedFaq] = useState(null);

	const faqCategories = [
		{
			id: "getting-started",
			title: "Getting Started",
			icon: BookOpen,
			faqs: [
				{
					id: 1,
					question: "How do I create my first domain?",
					answer: "To create your first domain, go to the Domains page and click the 'Add Domain' button. Fill in the domain name and configure the necessary settings.",
				},
				{
					id: 2,
					question: "How do I set up mailboxes?",
					answer: "After creating a domain, you can add mailboxes by going to the Mailboxes page and clicking 'Add Mailbox'. Enter the email address and set the quota.",
				},
				{
					id: 3,
					question: "What are the system requirements?",
					answer: "The system requires a modern web browser (Chrome, Firefox, Safari, Edge) and a stable internet connection. No additional software installation is needed.",
				},
			],
		},
		{
			id: "email-management",
			title: "Email Management",
			icon: Mail,
			faqs: [
				{
					id: 4,
					question: "How do I configure email forwarding?",
					answer: "Email forwarding can be configured in the Mailboxes section. Select the mailbox and go to the forwarding settings to set up rules.",
				},
				{
					id: 5,
					question: "How do I manage email quotas?",
					answer: "Email quotas can be managed in the Mailboxes page. Click on a mailbox and modify the quota settings as needed.",
				},
				{
					id: 6,
					question: "What is the maximum mailbox size?",
					answer: "The maximum mailbox size depends on your plan. Contact support for information about upgrading your storage limits.",
				},
			],
		},
		{
			id: "security",
			title: "Security & Access",
			icon: HelpCircle,
			faqs: [
				{
					id: 7,
					question: "How do I enable two-factor authentication?",
					answer: "Two-factor authentication can be enabled in the Security settings. Go to your profile and look for the 2FA section.",
				},
				{
					id: 8,
					question: "How do I manage user permissions?",
					answer: "User permissions are managed in the Roles & Permissions section. You can assign different permission levels to users.",
				},
				{
					id: 9,
					question: "How do I configure SSL certificates?",
					answer: "SSL certificates are managed in the SSL Certificates section. You can upload and configure certificates for your domains.",
				},
			],
		},
		{
			id: "troubleshooting",
			title: "Troubleshooting",
			icon: FileText,
			faqs: [
				{
					id: 10,
					question: "Why can't I send emails?",
					answer: "Check your domain configuration and ensure DNS records are properly set up. Also verify that your mailbox is active and not suspended.",
				},
				{
					id: 11,
					question: "How do I check system logs?",
					answer: "System logs are available in the System Logs section. You can view and filter logs by date, type, and severity level.",
				},
				{
					id: 12,
					question: "What should I do if the system is slow?",
					answer: "Check the Server Status page for system metrics. If issues persist, contact support with the specific error messages you're seeing.",
				},
			],
		},
	];

	const supportContacts = [
		{
			type: "Email Support",
			icon: Mail,
			contact: "support@example.com",
			description: "Get help via email",
			responseTime: "Within 24 hours",
			color: "text-blue-600",
			bgColor: "bg-blue-100",
		},
		{
			type: "Phone Support",
			icon: Phone,
			contact: "+1 (555) 123-4567",
			description: "Call us directly",
			responseTime: "Available 9 AM - 6 PM EST",
			color: "text-green-600",
			bgColor: "bg-green-100",
		},
		{
			type: "Live Chat",
			icon: MessageCircle,
			contact: "Start Chat",
			description: "Chat with our support team",
			responseTime: "Available 9 AM - 5 PM EST",
			color: "text-purple-600",
			bgColor: "bg-purple-100",
		},
	];

	const quickLinks = [
		{
			title: "Documentation",
			description: "Comprehensive guides and API documentation",
			icon: BookOpen,
			link: "#",
			color: "text-blue-600",
		},
		{
			title: "Video Tutorials",
			description: "Step-by-step video guides",
			icon: Video,
			link: "#",
			color: "text-green-600",
		},
		{
			title: "System Status",
			description: "Check current system status and uptime",
			icon: HelpCircle,
			link: "#",
			color: "text-orange-600",
		},
		{
			title: "Feature Requests",
			description: "Submit and vote on feature requests",
			icon: FileText,
			link: "#",
			color: "text-purple-600",
		},
	];

	const toggleFaq = (faqId) => {
		setExpandedFaq(expandedFaq === faqId ? null : faqId);
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
				<p className="mt-1 text-sm text-gray-500">Find answers, get help, and contact our support team</p>
			</div>

			{/* Search Section */}
			<Card>
				<Card.Content>
					<div className="text-center">
						<Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
						<h2 className="text-lg font-semibold text-gray-900 mb-2">How can we help you?</h2>
						<div className="max-w-md mx-auto">
							<Input placeholder="Search for help articles, guides, and FAQs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full" />
						</div>
					</div>
				</Card.Content>
			</Card>

			{/* Quick Links */}
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{quickLinks.map((link, index) => (
					<Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
						<Card.Content>
							<div className="text-center">
								<link.icon className={`h-8 w-8 mx-auto mb-3 ${link.color}`} />
								<h3 className="text-sm font-semibold text-gray-900 mb-1">{link.title}</h3>
								<p className="text-xs text-gray-500 mb-3">{link.description}</p>
								<Button variant="outline" size="sm" className="w-full">
									<ExternalLink className="h-3 w-3 mr-1" />
									Access
								</Button>
							</div>
						</Card.Content>
					</Card>
				))}
			</div>

			{/* Support Contacts */}
			<Card>
				<Card.Header>
					<Card.Title>Contact Support</Card.Title>
				</Card.Header>
				<Card.Content>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
						{supportContacts.map((contact, index) => (
							<div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
								<div className="flex items-center mb-3">
									<div className={`p-2 rounded-md ${contact.bgColor} mr-3`}>
										<contact.icon className={`h-5 w-5 ${contact.color}`} />
									</div>
									<div>
										<h3 className="text-sm font-semibold text-gray-900">{contact.type}</h3>
										<p className="text-xs text-gray-500">{contact.description}</p>
									</div>
								</div>
								<div className="space-y-2">
									<p className="text-sm font-medium text-gray-900">{contact.contact}</p>
									<div className="flex items-center text-xs text-gray-500">
										<Clock className="h-3 w-3 mr-1" />
										{contact.responseTime}
									</div>
								</div>
							</div>
						))}
					</div>
				</Card.Content>
			</Card>

			{/* FAQ Section */}
			<Card>
				<Card.Header>
					<Card.Title>Frequently Asked Questions</Card.Title>
				</Card.Header>
				<Card.Content>
					<div className="space-y-6">
						{faqCategories.map((category) => (
							<div key={category.id}>
								<div className="flex items-center mb-4">
									<category.icon className="h-5 w-5 text-gray-400 mr-2" />
									<h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
								</div>
								<div className="space-y-2">
									{category.faqs.map((faq) => (
										<div key={faq.id} className="border border-gray-200 rounded-lg">
											<button onClick={() => toggleFaq(faq.id)} className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors">
												<span className="text-sm font-medium text-gray-900">{faq.question}</span>
												{expandedFaq === faq.id ? <ChevronDown className="h-4 w-4 text-gray-400" /> : <ChevronRight className="h-4 w-4 text-gray-400" />}
											</button>
											{expandedFaq === faq.id && (
												<div className="px-4 pb-4">
													<p className="text-sm text-gray-600">{faq.answer}</p>
												</div>
											)}
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</Card.Content>
			</Card>

			{/* Additional Resources */}
			<Card>
				<Card.Header>
					<Card.Title>Additional Resources</Card.Title>
				</Card.Header>
				<Card.Content>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						<div className="p-4 border border-gray-200 rounded-lg">
							<div className="flex items-center mb-2">
								<User className="h-5 w-5 text-blue-600 mr-2" />
								<h3 className="text-sm font-semibold text-gray-900">User Guide</h3>
							</div>
							<p className="text-xs text-gray-500 mb-3">Complete user manual with detailed instructions</p>
							<Button variant="outline" size="sm">
								<ExternalLink className="h-3 w-3 mr-1" />
								View Guide
							</Button>
						</div>
						<div className="p-4 border border-gray-200 rounded-lg">
							<div className="flex items-center mb-2">
								<Tag className="h-5 w-5 text-green-600 mr-2" />
								<h3 className="text-sm font-semibold text-gray-900">API Documentation</h3>
							</div>
							<p className="text-xs text-gray-500 mb-3">Developer resources and API references</p>
							<Button variant="outline" size="sm">
								<ExternalLink className="h-3 w-3 mr-1" />
								View Docs
							</Button>
						</div>
						<div className="p-4 border border-gray-200 rounded-lg">
							<div className="flex items-center mb-2">
								<MessageCircle className="h-5 w-5 text-purple-600 mr-2" />
								<h3 className="text-sm font-semibold text-gray-900">Community Forum</h3>
							</div>
							<p className="text-xs text-gray-500 mb-3">Connect with other users and get help</p>
							<Button variant="outline" size="sm">
								<ExternalLink className="h-3 w-3 mr-1" />
								Join Forum
							</Button>
						</div>
					</div>
				</Card.Content>
			</Card>
		</div>
	);
};

export default HelpSupport;
