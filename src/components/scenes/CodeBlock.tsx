import React from "react";
import { useCurrentFrame, interpolate, Easing, spring, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";

// ─── Types ───────────────────────────────────────────────────────────────────

export type CodeLanguage =
  | "typescript"
  | "javascript"
  | "python"
  | "bash"
  | "json"
  | "plain";

export interface CodeBlockProps {
  /** Source code string (use template literals for multi-line) */
  code: string;
  /** Language for syntax highlighting */
  language?: CodeLanguage;
  /** Frame at which the first line begins to reveal */
  startRevealFrame?: number;
  /** Frames between each line appearing */
  framesPerLine?: number;
  /** 1-based line number to highlight as "active" (glow + accent border) */
  activeLine?: number | null;
  /** Optional animated focus timeline shifting activeLine across frames */
  activeLineTimeline?: readonly { fromFrame: number; line: number }[];
  /** Dim non-active lines when an active line is focused */
  dimInactiveLines?: boolean;
  /** Font size (px); defaults to 28 */
  fontSize?: number;
  /** Max width of the block; defaults to 936 */
  width?: number;
  /** Show line numbers */
  showLineNumbers?: boolean;
  /** Optional file name shown in the header tab */
  fileName?: string;
  /** If true, animate the whole block sliding in from bottom before line reveals */
  blockEntrance?: boolean;
}

// ─── Lightweight syntax tokeniser ────────────────────────────────────────────

type TokenType =
  | "keyword"
  | "string"
  | "comment"
  | "number"
  | "type"
  | "function"
  | "operator"
  | "punctuation"
  | "builtin"
  | "decorator"
  | "plain";

interface Token {
  type: TokenType;
  value: string;
}

const TOKEN_COLORS: Record<TokenType, string> = {
  keyword:     "#CF7EFF",   // Purple — keywords
  string:      "#A8E06A",   // Green — strings
  comment:     "#606C80",   // Dark muted — comments
  number:      "#FFAD24",   // Orange — numbers (brand accent)
  type:        "#29DDE0",   // Cyan — types/interfaces (brand accent)
  function:    "#79BFFF",   // Sky blue — function names
  operator:    "#9299AA",   // Muted gray — operators
  punctuation: "#9299AA",   // Muted gray — brackets, commas
  builtin:     "#FF8C69",   // Salmon — console, print, etc.
  decorator:   "#FFAD24",   // Orange — decorators
  plain:       "#F4F4F8",   // Off-white — plain text
};

// Keyword sets per language
const KEYWORDS: Record<CodeLanguage, string[]> = {
  typescript: [
    "const", "let", "var", "function", "return", "if", "else", "for", "while",
    "class", "interface", "type", "extends", "implements", "export", "import",
    "from", "async", "await", "new", "this", "typeof", "instanceof", "void",
    "null", "undefined", "true", "false", "readonly", "public", "private",
    "protected", "static", "abstract", "enum", "namespace", "as", "is", "in",
    "of", "break", "continue", "try", "catch", "finally", "throw", "switch",
    "case", "default", "do", "delete", "keyof", "never", "unknown", "any",
  ],
  javascript: [
    "const", "let", "var", "function", "return", "if", "else", "for", "while",
    "class", "extends", "export", "import", "from", "async", "await", "new",
    "this", "typeof", "instanceof", "null", "undefined", "true", "false",
    "break", "continue", "try", "catch", "finally", "throw", "switch", "case",
    "default", "do", "delete", "in", "of",
  ],
  python: [
    "def", "class", "return", "if", "elif", "else", "for", "while", "import",
    "from", "as", "with", "in", "not", "and", "or", "is", "lambda", "pass",
    "break", "continue", "try", "except", "finally", "raise", "yield", "async",
    "await", "True", "False", "None", "print", "self", "super",
  ],
  bash: [
    "if", "then", "else", "fi", "for", "do", "done", "while", "case", "esac",
    "function", "return", "exit", "echo", "cd", "ls", "mkdir", "rm", "cp",
    "mv", "cat", "grep", "curl", "npm", "npx", "node", "git", "export",
    "source", "sudo", "chmod", "chown", "export",
  ],
  json: [],
  plain: [],
};

const BUILTINS: Record<CodeLanguage, string[]> = {
  typescript: ["console", "Math", "JSON", "Promise", "Array", "Object", "String", "Number", "Boolean", "Error", "fetch"],
  javascript: ["console", "Math", "JSON", "Promise", "Array", "Object", "String", "Number", "Boolean", "Error", "fetch"],
  python: ["print", "len", "range", "type", "str", "int", "float", "list", "dict", "set", "open", "enumerate", "zip", "map", "filter"],
  bash: [],
  json: [],
  plain: [],
};

function tokenizeLine(line: string, lang: CodeLanguage): Token[] {
  if (lang === "plain" || lang === "json") {
    if (lang === "json") return tokenizeJson(line);
    return [{ type: "plain", value: line }];
  }

  const tokens: Token[] = [];
  let i = 0;

  const keywords = new Set(KEYWORDS[lang]);
  const builtins = new Set(BUILTINS[lang]);

  while (i < line.length) {
    // Single-line comment
    if (
      (lang !== "python" && lang !== "bash" && line[i] === "/" && line[i + 1] === "/") ||
      (lang === "python" && line[i] === "#") ||
      (lang === "bash" && line[i] === "#")
    ) {
      tokens.push({ type: "comment", value: line.slice(i) });
      break;
    }

    // Decorator (@something)
    if (line[i] === "@" && lang !== "bash") {
      let j = i + 1;
      while (j < line.length && /[\w]/.test(line[j])) j++;
      tokens.push({ type: "decorator", value: line.slice(i, j) });
      i = j;
      continue;
    }

    // String — double quote
    if (line[i] === '"' || line[i] === "'" || line[i] === "`") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\" && j + 1 < line.length) { j += 2; continue; }
        if (line[j] === quote) { j++; break; }
        j++;
      }
      tokens.push({ type: "string", value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Number
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[\w]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9._]/.test(line[j])) j++;
      tokens.push({ type: "number", value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Word — keyword / type / builtin / function / identifier
    if (/[a-zA-Z_$]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[\w$]/.test(line[j])) j++;
      const word = line.slice(i, j);
      // Look ahead for `(` to detect function call
      const afterWord = line.slice(j).trimStart();
      let type: TokenType = "plain";
      if (keywords.has(word)) {
        type = "keyword";
      } else if (builtins.has(word)) {
        type = "builtin";
      } else if (lang === "typescript" && /^[A-Z]/.test(word)) {
        type = "type";
      } else if (afterWord.startsWith("(")) {
        type = "function";
      }
      tokens.push({ type, value: word });
      i = j;
      continue;
    }

    // Operator
    if (/[=+\-*/<>!&|^~%]/.test(line[i])) {
      tokens.push({ type: "operator", value: line[i] });
      i++;
      continue;
    }

    // Punctuation
    if (/[{}[\](),.;:]/.test(line[i])) {
      tokens.push({ type: "punctuation", value: line[i] });
      i++;
      continue;
    }

    // Space / other
    tokens.push({ type: "plain", value: line[i] });
    i++;
  }

  return tokens;
}

function tokenizeJson(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < line.length) {
    if (line[i] === '"') {
      let j = i + 1;
      while (j < line.length && line[j] !== '"') j++;
      j++;
      // Check if it's a key (followed by :)
      const rest = line.slice(j).trimStart();
      tokens.push({ type: rest.startsWith(":") ? "type" : "string", value: line.slice(i, j) });
      i = j;
    } else if (/[0-9-]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[0-9.\-eE+]/.test(line[j])) j++;
      tokens.push({ type: "number", value: line.slice(i, j) });
      i = j;
    } else if (line.slice(i).startsWith("true") || line.slice(i).startsWith("false") || line.slice(i).startsWith("null")) {
      const word = line.slice(i).startsWith("true") ? "true" : line.slice(i).startsWith("false") ? "false" : "null";
      tokens.push({ type: "keyword", value: word });
      i += word.length;
    } else {
      tokens.push({ type: /[{}[\],:]/.test(line[i]) ? "punctuation" : "plain", value: line[i] });
      i++;
    }
  }
  return tokens;
}

// ─── Component ───────────────────────────────────────────────────────────────

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = "typescript",
  startRevealFrame = 0,
  framesPerLine = 6,
  activeLine = null,
  activeLineTimeline,
  dimInactiveLines = false,
  fontSize = 28,
  width = 936,
  showLineNumbers = true,
  fileName,
  blockEntrance = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = code.split("\n");
  const lineNumberWidth = showLineNumbers ? 56 : 0;
  const lineHeight = fontSize * 1.75;

  // Whole-block spring entrance from bottom
  const blockSpring = blockEntrance
    ? spring({ frame, fps, config: { damping: 18, stiffness: 130, mass: 1 } })
    : 1;
  const blockOpacity = blockEntrance ? Math.min(1, blockSpring * 1.5) : 1;
  const blockTranslateY = blockEntrance ? (1 - blockSpring) * 40 : 0;

  // Resolve active line (supports animated timeline or static activeLine)
  let resolvedActiveLine: number | null = activeLine;
  if (activeLineTimeline && activeLineTimeline.length > 0) {
    for (const step of activeLineTimeline) {
      if (frame >= step.fromFrame) {
        resolvedActiveLine = step.line;
      }
    }
  }

  // Active line left-border glow pulse
  const activePulse =
    resolvedActiveLine !== null
      ? 0.55 + ((Math.sin((frame / fps) * Math.PI * 2 * 1.1) + 1) / 2) * 0.45
      : 0;

  return (
    <div
      style={{
        width,
        fontFamily: BRAND_FONTS.code,
        fontSize,
        lineHeight: `${lineHeight}px`,
        direction: "ltr",
        textAlign: "left",
        borderRadius: 16,
        overflow: "hidden",
        background: "#0D1525",
        border: `1.5px solid #1E2D4A`,
        boxShadow: "0 8px 48px rgba(0,0,0,0.6)",
        opacity: blockOpacity,
        transform: `translateY(${blockTranslateY}px)`,
      }}
    >
      {/* ── Tab bar ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "12px 20px",
          background: "#0A1120",
          borderBottom: "1px solid #1E2D4A",
        }}
      >
        {/* Traffic lights */}
        {(["#FF5F56", "#FFBD2E", "#27C93F"] as const).map((color, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: color,
              opacity: 0.85,
            }}
          />
        ))}
        {fileName && (
          <span
            style={{
              marginLeft: 16,
              fontSize: fontSize * 0.75,
              color: BRAND_COLORS.mutedGray,
              letterSpacing: 0.3,
            }}
          >
            {fileName}
          </span>
        )}
      </div>

      {/* ── Code lines ── */}
      <div style={{ padding: "16px 0", overflowX: "hidden" }}>
        {lines.map((line, lineIndex) => {
          const lineRevealFrame = startRevealFrame + lineIndex * framesPerLine;
          const opacity = interpolate(
            frame,
            [lineRevealFrame, lineRevealFrame + framesPerLine],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }
          );
          const translateX = interpolate(
            frame,
            [lineRevealFrame, lineRevealFrame + framesPerLine],
            [-24, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
          );

          const isActive =
            resolvedActiveLine !== null && resolvedActiveLine === lineIndex + 1;
          const focusOpacityMultiplier =
            dimInactiveLines && resolvedActiveLine !== null && !isActive
              ? 0.48
              : 1;
          const tokens = tokenizeLine(line, language);

          return (
            <div
              key={lineIndex}
              style={{
                display: "flex",
                alignItems: "center",
                opacity: opacity * focusOpacityMultiplier,
                transform: `translateX(${translateX}px)`,
                height: lineHeight,
                background: isActive
                  ? `rgba(41, 221, 224, ${0.05 + activePulse * 0.08})`
                  : "transparent",
                borderLeft: isActive
                  ? `3px solid rgba(41, 221, 224, ${activePulse})`
                  : "3px solid transparent",
              }}
            >
              {/* Line number */}
              {showLineNumbers && (
                <span
                  style={{
                    width: lineNumberWidth,
                    textAlign: "right",
                    paddingRight: 20,
                    color: isActive ? BRAND_COLORS.cyan : "#3A4860",
                    userSelect: "none",
                    flexShrink: 0,
                    fontSize: fontSize * 0.78,
                  }}
                >
                  {lineIndex + 1}
                </span>
              )}

              {/* Code content */}
              <span style={{ paddingLeft: 16, paddingRight: 20, flex: 1, whiteSpace: "pre" }}>
                {tokens.map((token, ti) => (
                  <span key={ti} style={{ color: TOKEN_COLORS[token.type] }}>
                    {token.value}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
