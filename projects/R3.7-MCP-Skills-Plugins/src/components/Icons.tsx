import React from "react";

type IconProps = {
  readonly size?: number;
  readonly color?: string;
};

export const ClaudeSparkIcon: React.FC<IconProps> = ({
  size = 28,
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

export const EmailIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="3"
      stroke={color}
      strokeWidth={1.8}
    />
    <path
      d="M4 7L12 13L20 7"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FilesIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M3 7C3 5.89543 3.89543 5 5 5H9.5L11.5 7H19C20.1046 7 21 7.89543 21 9V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V7Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="16"
      rx="3"
      stroke={color}
      strokeWidth={1.8}
    />
    <path
      d="M8 3V6M16 3V6M3 10H21"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <circle cx="8.5" cy="14.5" r="1.2" fill={color} />
    <circle cx="12" cy="14.5" r="1.2" fill={color} />
    <circle cx="15.5" cy="14.5" r="1.2" fill={color} />
  </svg>
);

export const AccessCardIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2.5"
      stroke={color}
      strokeWidth={1.8}
    />
    <circle cx="8.5" cy="11.5" r="2" stroke={color} strokeWidth={1.6} />
    <path
      d="M13 10H18M13 14H17"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </svg>
);

export const DocumentIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#F4F4F8",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 3H14L19 8V19C19 20.1046 18.1046 21 17 21H6C4.89543 21 4 20.1046 4 19V5C4 3.89543 4.89543 3 6 3Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <path
      d="M14 3V8H19M8 13H15M8 17H13"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </svg>
);

export const PackageIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <path
      d="M12 12L20 7M12 12L4 7M12 12V21.5"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="5"
      y="11"
      width="14"
      height="10"
      rx="2.5"
      stroke={color}
      strokeWidth={1.9}
    />
    <path
      d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
    />
  </svg>
);

export const UnlockIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="5"
      y="11"
      width="14"
      height="10"
      rx="2.5"
      stroke={color}
      strokeWidth={1.9}
    />
    <path
      d="M8 11V7C8 4.79086 9.79086 3 12 3C13.8638 3 15.4299 4.27477 15.874 6"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
    />
  </svg>
);

export const BookmarkIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 4C6 2.89543 6.89543 2 8 2H16C17.1046 2 18 2.89543 18 4V21L12 17L6 21V4Z"
      stroke={color}
      strokeWidth={1.9}
      strokeLinejoin="round"
    />
  </svg>
);

export const UserBadgeIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#F4F4F8",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" stroke={color} strokeWidth={1.8} />
    <path
      d="M5 20C5 16.6863 8.13401 14 12 14C15.866 14 19 16.6863 19 20"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </svg>
);
