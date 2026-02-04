import { Edit2 } from "lucide-react";

export interface AppointmentFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateTime: string;
}

interface AppointmentFormFieldsProps {
  data: AppointmentFormData;
  onChange: (data: AppointmentFormData) => void;
}

export default function AppointmentFormFields({
  data,
  onChange,
}: AppointmentFormFieldsProps) {
  const handleChange = (field: keyof AppointmentFormData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* First Name */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-2">
            First Name
          </label>
          <div className="relative">
            <input
              type="text"
              value={data.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              placeholder="John"
              className="w-full border-b-2 border-gray-200 focus:border-blue-500 outline-none px-0 py-2 text-sm text-gray-900 bg-transparent"
            />
            <span className="absolute right-0 top-1/2 -translate-y-1/2">
              <Edit2 className="h-4 w-4 text-gray-400" />
            </span>
          </div>
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-2">
            Last Name
          </label>
          <div className="relative">
            <input
              type="text"
              value={data.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              placeholder="Doe"
              className="w-full border-b-2 border-gray-200 focus:border-blue-500 outline-none px-0 py-2 text-sm text-gray-900 bg-transparent"
            />
            <span className="absolute right-0 top-1/2 -translate-y-1/2">
              <Edit2 className="h-4 w-4 text-gray-400" />
            </span>
          </div>
        </div>
      </div>

      {/* Email Field */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-2">
          Email
        </label>
        <div className="relative">
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="your.email@example.com"
            className="w-full border-b-2 border-gray-200 focus:border-blue-500 outline-none px-0 py-2 text-sm text-gray-900 bg-transparent"
          />
          <span className="absolute right-0 top-1/2 -translate-y-1/2">
            <Edit2 className="h-4 w-4 text-gray-400" />
          </span>
        </div>
      </div>

      {/* Phone Field */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-2">
          Phone
        </label>
        <div className="relative">
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+33 01 23 45 67 89"
            className="w-full border-b-2 border-gray-200 focus:border-blue-500 outline-none px-0 py-2 text-sm text-gray-900 bg-transparent"
          />
          <span className="absolute right-0 top-1/2 -translate-y-1/2">
            <Edit2 className="h-4 w-4 text-gray-400" />
          </span>
        </div>
      </div>
    </div>
  );
}
