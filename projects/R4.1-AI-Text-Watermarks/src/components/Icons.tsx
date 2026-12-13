import React from "react";

type IconProps = {
  readonly size?: number;
  readonly color?: string;
};

export const WatermarkSealIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.5L19 5.5V11.5C19 16.2 15.9 19.9 12 21.5C8.1 19.9 5 16.2 5 11.5V5.5L12 2.5Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <path
      d="M9 12L11 14L15.2 9.8"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const MagnifierScanIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="6.5" stroke={color} strokeWidth={1.8} />
    <path
      d="M16 16L20.5 20.5M8.5 11H13.5"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
    />
  </svg>
);

export const DiceProbabilityIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      rx="3.5"
      stroke={color}
      strokeWidth={1.8}
    />
    <circle cx="8.5" cy="8.5" r="1.4" fill={color} />
    <circle cx="12" cy="12" r="1.4" fill={color} />
    <circle cx="15.5" cy="15.5" r="1.4" fill={color} />
  </svg>
);

export const CloudHubIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M7.5 18H17C19.2 18 21 16.2 21 14C21 11.9 19.4 10.2 17.3 10C16.6 6.9 13.8 4.8 10.6 5.2C7.8 5.6 5.7 8 5.6 10.8C4 11.3 3 12.8 3 14.5C3 16.5 4.6 18 6.6 18H7.5Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </svg>
);

export const EditDecayIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 17L9 12L13 15L20 7"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 7H20V11.5"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShieldLockIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="5"
      y="10"
      width="14"
      height="10"
      rx="2.5"
      stroke={color}
      strokeWidth={1.8}
    />
    <path
      d="M8.5 10V7.5C8.5 5.567 10.067 4 12 4C13.933 4 15.5 5.567 15.5 7.5V10"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <circle cx="12" cy="15" r="1.4" fill={color} />
  </svg>
);

export const ClaudeSparkIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17M5 12H19"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </svg>
);

export const OpenAiRingIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="8" stroke={color} strokeWidth={1.8} />
    <circle cx="12" cy="12" r="3.2" stroke={color} strokeWidth={1.8} />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.8} />
    <path
      d="M8.5 12.2L10.9 14.6L15.8 9.6"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShareArrowIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#0B1020",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M14 5L20 11L14 17M20 11H9C5.7 11 4 13.2 4 17"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
