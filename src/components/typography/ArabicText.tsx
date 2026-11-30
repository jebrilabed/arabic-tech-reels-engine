import React from "react";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";

const RTL_CHAR_REGEX = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const LATIN_OR_URL_TOKEN_REGEX =
  /^(?:https?:\/\/[^\s]+|[A-Za-z0-9][A-Za-z0-9._:/-]*)$/;

export type TextToken = {
  readonly text: string;
  readonly isLtr: boolean;
  readonly isUrl: boolean;
};

/**
 * Splits text into bidi-safe tokens for Arabic + mixed English/URLs.
 * Consecutive Latin words (e.g. "AI Tools") are grouped into one LTR token
 * so they never reverse inside an RTL flex/inline-block container.
 */
export const tokenizeBidiText = (text: string): TextToken[] => {
  const rawWords = text.trim().split(/\s+/).filter(Boolean);
  const tokens: TextToken[] = [];

  for (const word of rawWords) {
    const isLtr =
      !RTL_CHAR_REGEX.test(word) && LATIN_OR_URL_TOKEN_REGEX.test(word);
    const isUrl = /^https?:\/\//i.test(word);

    const prev = tokens[tokens.length - 1];
    if (isLtr && !isUrl && prev && prev.isLtr && !prev.isUrl) {
      tokens[tokens.length - 1] = {
        text: `${prev.text} ${word}`,
        isLtr: true,
        isUrl: false,
      };
    } else {
      tokens.push({ text: word, isLtr, isUrl });
    }
  }

  return tokens;
};

export const detectRtl = (text: string): boolean => RTL_CHAR_REGEX.test(text);

export type ArabicTextProps = {
  readonly children: string;
  readonly size?: number;
  readonly weight?: 400 | 500 | 600 | 700;
  readonly color?: string;
  readonly align?: "right" | "center" | "left";
  readonly lineHeight?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Bidi-safe Arabic text component that isolates embedded English terms
 * (e.g. RAG, AI Tools, Next.js) and URLs so punctuation and word order stay intact.
 */
export const ArabicText: React.FC<ArabicTextProps> = ({
  children,
  size = 36,
  weight = 400,
  color = BRAND_COLORS.offWhite,
  align = "center",
  lineHeight = 1.45,
  style,
}) => {
  const isRtl = detectRtl(children);
  const tokens = tokenizeBidiText(children);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      lang={isRtl ? "ar" : "en"}
      style={{
        fontFamily: BRAND_FONTS.arabic,
        fontSize: size,
        fontWeight: weight,
        color,
        textAlign: align,
        lineHeight,
        ...style,
      }}
    >
      {tokens.map((token, idx) => (
        <React.Fragment key={`${token.text}-${idx}`}>
          {idx > 0 ? " " : null}
          {token.isLtr ? (
            <bdi
              dir="ltr"
              style={{
                unicodeBidi: "isolate",
                fontFamily: token.isUrl
                  ? BRAND_FONTS.code
                  : BRAND_FONTS.arabic,
                color: token.isUrl ? BRAND_COLORS.cyan : undefined,
              }}
            >
              {token.text}
            </bdi>
          ) : (
            token.text
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
