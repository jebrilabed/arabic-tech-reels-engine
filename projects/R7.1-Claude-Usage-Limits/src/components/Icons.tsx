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

export const GaugeIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4.93 17.5A9 9 0 1 1 19.07 17.5"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
    />
    <path
      d="M12 13L16 9"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <circle cx="12" cy="13" r="1.6" fill={color} />
  </svg>
);

export const ChatStackIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="4"
      width="18"
      height="5"
      rx="2"
      stroke={color}
      strokeWidth={1.8}
    />
    <rect
      x="3"
      y="10.5"
      width="18"
      height="5"
      rx="2"
      stroke={color}
      strokeWidth={1.8}
    />
    <rect
      x="3"
      y="17"
      width="13"
      height="4"
      rx="1.8"
      stroke={color}
      strokeWidth={1.8}
    />
  </svg>
);

export const NewChatIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 4H6C4.34315 4 3 5.34315 3 7V15C3 16.6569 4.34315 18 6 18H8V21L12.5 18H18C19.6569 18 21 16.6569 21 15V12"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18 3V9M15 6H21"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </svg>
);

export const MessageListIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="4"
      width="18"
      height="16"
      rx="3"
      stroke={color}
      strokeWidth={1.8}
    />
    <path
      d="M7 9H17M7 13H14M7 17H11"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </svg>
);

export const FolderProjectIcon: React.FC<IconProps> = ({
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
    <path
      d="M9 13H15M12 10V16"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </svg>
);

export const SlidersEffortIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#F4F4F8",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 7H20M4 12H20M4 17H20"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <circle cx="9" cy="7" r="2.2" fill="#0B1020" stroke={color} strokeWidth={1.8} />
    <circle cx="15" cy="12" r="2.2" fill="#0B1020" stroke={color} strokeWidth={1.8} />
    <circle cx="7" cy="17" r="2.2" fill="#0B1020" stroke={color} strokeWidth={1.8} />
  </svg>
);

export const PlugConnectorIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M9 3V8M15 3V8M7 8H17V11C17 13.7614 14.7614 16 12 16C9.23858 16 7 13.7614 7 11V8ZM12 16V21"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SurfacesPoolIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#29DDE0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="8" height="6" rx="1.5" stroke={color} strokeWidth={1.7} />
    <rect x="13" y="4" width="8" height="6" rx="1.5" stroke={color} strokeWidth={1.7} />
    <rect x="6" y="14" width="12" height="6" rx="1.5" stroke={color} strokeWidth={1.7} />
    <path d="M7 10V12H17V10M12 12V14" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
  </svg>
);

export const ShareArrowIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M21 3L14 21L11 13L3 10L21 3Z"
      stroke={color}
      strokeWidth={1.9}
      strokeLinejoin="round"
    />
  </svg>
);

export const FlameIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#FFAD24",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.5C12 2.5 17 7 17 13C17 16.5 14.76 19.5 12 19.5C9.24 19.5 7 16.5 7 13C7 10.6 8.1 8.5 9.4 7C9.6 9.1 10.9 10.2 11.8 10.2C11.3 8.1 11.7 5.2 12 2.5Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </svg>
);
