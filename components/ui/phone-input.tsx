"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

const countries: Country[] = [
  { code: "KE", name: "Kenya", dialCode: "+254", flag: "🇰🇪" },
  { code: "UG", name: "Uganda", dialCode: "+256", flag: "🇺🇬" },
  { code: "TZ", name: "Tanzania", dialCode: "+255", flag: "🇹🇿" },
  { code: "RW", name: "Rwanda", dialCode: "+250", flag: "🇷🇼" },
  { code: "ET", name: "Ethiopia", dialCode: "+251", flag: "🇪🇹" },
  //   { code: "NG", name: "Nigeria", dialCode: "+234", flag: "🇳🇬" },
  //   { code: "ZA", name: "South Africa", dialCode: "+27", flag: "🇿🇦" },
  //   { code: "GH", name: "Ghana", dialCode: "+233", flag: "🇬🇭" },
  //   { code: "EG", name: "Egypt", dialCode: "+20", flag: "🇪🇬" },
  //   { code: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" },
  //   { code: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧" },
];

interface PhoneInputProps {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    { value = "", onChange, disabled, className, placeholder = "712 345 678" },
    ref
  ) => {
    // Parse the phone number to extract country code and number
    const parsePhoneNumber = (phone: string) => {
      if (!phone) return { dialCode: "+254", number: "" };

      const country = countries.find((c) => phone.startsWith(c.dialCode));
      if (country) {
        return {
          dialCode: country.dialCode,
          number: phone.slice(country.dialCode.length),
        };
      }
      return { dialCode: "+254", number: phone };
    };

    const { dialCode: initialDialCode, number: initialNumber } =
      parsePhoneNumber(value);
    const [selectedCountry, setSelectedCountry] =
      React.useState(initialDialCode);
    const [phoneNumber, setPhoneNumber] = React.useState(initialNumber);

    const handleCountryChange = (newDialCode: string) => {
      setSelectedCountry(newDialCode);
      const fullNumber = `${newDialCode}${phoneNumber}`;
      onChange?.(fullNumber);
    };

    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newNumber = e.target.value.replace(/[^0-9]/g, "");
      setPhoneNumber(newNumber);
      const fullNumber = `${selectedCountry}${newNumber}`;
      onChange?.(fullNumber);
    };

    // Update local state when value prop changes
    React.useEffect(() => {
      const { dialCode, number } = parsePhoneNumber(value);
      setSelectedCountry(dialCode);
      setPhoneNumber(number);
    }, [value]);

    const selectedCountryData = countries.find(
      (c) => c.dialCode === selectedCountry
    );

    return (
      <div className={cn("flex gap-2", className)}>
        <Select
          value={selectedCountry}
          onValueChange={handleCountryChange}
          disabled={disabled}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue>
              <div className="flex items-center gap-2">
                <span className="text-lg">{selectedCountryData?.flag}</span>
                <span className="text-sm">{selectedCountry}</span>
              </div>
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {countries.map((country) => (
              <SelectItem key={country.code} value={country.dialCode}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{country.flag}</span>
                  <span className="text-sm">{country.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {country.dialCode}
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          ref={ref}
          type="tel"
          value={phoneNumber}
          onChange={handleNumberChange}
          disabled={disabled}
          placeholder={placeholder}
          className="flex-1"
        />
      </div>
    );
  }
);

PhoneInput.displayName = "PhoneInput";
