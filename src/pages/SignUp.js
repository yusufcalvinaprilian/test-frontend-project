import React, { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Badge from "../components/ui/Badge";
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Shield, CheckCircle, User, Building, Phone } from "lucide-react";

const SignUp = () => {
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		company: "",
		password: "",
		confirmPassword: "",
		agreeToTerms: false,
	});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const handleInputChange = (field, value) => {
		setFormData({ ...formData, [field]: value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setIsLoading(true);
		// Simulate API call
		setTimeout(() => {
			setIsLoading(false);
			console.log("Sign up attempt:", formData);
		}, 2000);
	};

	const passwordRequirements = [
		{ text: "At least 8 characters", met: formData.password.length >= 8 },
		{ text: "Contains uppercase letter", met: /[A-Z]/.test(formData.password) },
		{ text: "Contains lowercase letter", met: /[a-z]/.test(formData.password) },
		{ text: "Contains number", met: /\d/.test(formData.password) },
		{ text: "Contains special character", met: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password) },
	];

	const isPasswordValid = passwordRequirements.every((req) => req.met);
	const isFormValid = isPasswordValid && formData.password === formData.confirmPassword && formData.agreeToTerms;

	return (
		<div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
			{/* Header */}
			<div className="sm:mx-auto sm:w-full sm:max-w-md">
				<div className="flex justify-center">
					<div className="flex items-center space-x-2">
						<div className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center">
							<Shield className="h-6 w-6 text-white" />
						</div>
						<h1 className="text-2xl font-bold text-gray-900">Email Admin</h1>
					</div>
				</div>
				<h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Create your account</h2>
				<p className="mt-2 text-center text-sm text-gray-600">
					Already have an account?{" "}
					<Link to="/sign-in" className="font-medium text-blue-600 hover:text-blue-500 transition-colors duration-200">
						Sign in here
					</Link>
				</p>
			</div>

			{/* Form */}
			<div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
				<Card className="shadow-lg">
					<Card.Content className="p-8">
						<form onSubmit={handleSubmit} className="space-y-6">
							{/* Name Fields */}
							<div className="grid grid-cols-2 gap-4">
								<div>
									<Input label="First Name" type="text" value={formData.firstName} onChange={(e) => handleInputChange("firstName", e.target.value)} placeholder="John" required icon={<User className="h-5 w-5 text-gray-400" />} />
								</div>
								<div>
									<Input label="Last Name" type="text" value={formData.lastName} onChange={(e) => handleInputChange("lastName", e.target.value)} placeholder="Doe" required icon={<User className="h-5 w-5 text-gray-400" />} />
								</div>
							</div>

							{/* Email Field */}
							<div>
								<Input label="Email address" type="email" value={formData.email} onChange={(e) => handleInputChange("email", e.target.value)} placeholder="john@example.com" required icon={<Mail className="h-5 w-5 text-gray-400" />} />
							</div>

							{/* Phone Field */}
							<div>
								<Input label="Phone Number" type="tel" value={formData.phone} onChange={(e) => handleInputChange("phone", e.target.value)} placeholder="+1 (555) 123-4567" icon={<Phone className="h-5 w-5 text-gray-400" />} />
							</div>

							{/* Company Field */}
							<div>
								<Input label="Company (Optional)" type="text" value={formData.company} onChange={(e) => handleInputChange("company", e.target.value)} placeholder="Acme Corporation" icon={<Building className="h-5 w-5 text-gray-400" />} />
							</div>

							{/* Password Field */}
							<div>
								<Input
									label="Password"
									type={showPassword ? "text" : "password"}
									value={formData.password}
									onChange={(e) => handleInputChange("password", e.target.value)}
									placeholder="Create a strong password"
									required
									icon={<Lock className="h-5 w-5 text-gray-400" />}
									rightIcon={
										<button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200">
											{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
										</button>
									}
								/>

								{/* Password Requirements */}
								{formData.password && (
									<div className="mt-2 space-y-1">
										{passwordRequirements.map((req, index) => (
											<div key={index} className="flex items-center text-xs">
												<CheckCircle className={`h-3 w-3 mr-2 ${req.met ? "text-green-500" : "text-gray-300"}`} />
												<span className={req.met ? "text-green-600" : "text-gray-500"}>{req.text}</span>
											</div>
										))}
									</div>
								)}
							</div>

							{/* Confirm Password Field */}
							<div>
								<Input
									label="Confirm Password"
									type={showConfirmPassword ? "text" : "password"}
									value={formData.confirmPassword}
									onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
									placeholder="Confirm your password"
									required
									icon={<Lock className="h-5 w-5 text-gray-400" />}
									rightIcon={
										<button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200">
											{showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
										</button>
									}
								/>

								{/* Password Match Indicator */}
								{formData.confirmPassword && (
									<div className="mt-1">
										{formData.password === formData.confirmPassword ? (
											<Badge variant="success" size="sm">
												<CheckCircle className="h-3 w-3 mr-1" />
												Passwords match
											</Badge>
										) : (
											<Badge variant="danger" size="sm">
												Passwords don't match
											</Badge>
										)}
									</div>
								)}
							</div>

							{/* Terms and Conditions */}
							<div className="flex items-start">
								<input
									id="agree-terms"
									name="agree-terms"
									type="checkbox"
									checked={formData.agreeToTerms}
									onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
									className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-colors duration-200 mt-1"
								/>
								<label htmlFor="agree-terms" className="ml-2 block text-sm text-gray-900">
									I agree to the{" "}
									<button type="button" className="text-blue-600 hover:text-blue-500 transition-colors duration-200">
										Terms of Service
									</button>{" "}
									and{" "}
									<button type="button" className="text-blue-600 hover:text-blue-500 transition-colors duration-200">
										Privacy Policy
									</button>
								</label>
							</div>

							{/* Submit Button */}
							<div>
								<Button type="submit" className="w-full" loading={isLoading} disabled={isLoading || !isFormValid}>
									{isLoading ? "Creating account..." : "Create account"}
								</Button>
							</div>
						</form>

						{/* Divider */}
						<div className="mt-6">
							<div className="relative">
								<div className="absolute inset-0 flex items-center">
									<div className="w-full border-t border-gray-300" />
								</div>
								<div className="relative flex justify-center text-sm">
									<span className="px-2 bg-white text-gray-500">Or continue with</span>
								</div>
							</div>
						</div>

						{/* Social Login */}
						<div className="mt-6 grid grid-cols-2 gap-3">
							<Button variant="outline" className="w-full">
								<svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
									<path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
									<path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.38l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
									<path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
									<path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
								</svg>
								Google
							</Button>
							<Button variant="outline" className="w-full">
								<svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
									<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
								</svg>
								Facebook
							</Button>
						</div>
					</Card.Content>
				</Card>

				{/* Back to Dashboard */}
				<div className="mt-6 text-center">
					<Link to="/" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200">
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back to Dashboard
					</Link>
				</div>
			</div>
		</div>
	);
};

export default SignUp;
