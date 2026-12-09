import React from "react";
import { Video } from "@remotion/media";
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
  WindowCard,
} from "../components/ReelChrome";
import { ChatStackIcon, NewChatIcon } from "../components/Icons";

export const Scene3LongChat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.longChat.start, SCENES.longChat.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.longChat.end - 12, SCENES.longChat.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const stackActive = frame >= CUES.longContext;
  const newChatActive = frame >= CUES.longNewChat;

  const stackP = interpolate(
    frame,
    [CUES.longContext, CUES.longTaskDone],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const newChatP = spring({
    frame: Math.max(0, frame - CUES.longNewChat),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const stackItems = [
    { label: "Task A · Prompt + Files", color: BRAND_COLORS.offWhite, threshold: 0.1 },
    { label: "Follow-ups + Outputs", color: BRAND_COLORS.orange, threshold: 0.45 },
    { label: "Unrelated Task B (Mixed)", color: BRAND_COLORS.orange, threshold: 0.78 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 90,
        gap: 22,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="01"
        title="المحادثات الطويلة"
        subtitle="كل رسالة جديدة بتعيد قراءة السياق المتراكم"
        accentColor={BRAND_COLORS.orange}
        icon={<ChatStackIcon size={30} color={BRAND_COLORS.orange} />}
        startFrame={SCENES.longChat.start}
      />

      {/* Verified Stock Video Card */}
      <WindowCard
        title="continuous-session.mp4"
        badgeText="فيديو مرجعي"
        badgeKind="stock"
        borderColor={CARD_BORDER}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 310,
            overflow: "hidden",
          }}
        >
          <Video
            src={staticFile("projects/R7.1-Claude-Usage-Limits/long-conversation.mp4")}
            muted
            loop
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 880,
              height: 495,
              transform: "translate(-50%, -50%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(11,16,32,0.12) 0%, rgba(11,16,32,0.72) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 14,
              right: 20,
              left: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 18,
                color: BRAND_COLORS.orange,
                fontWeight: 700,
              }}
            >
              {stackActive ? "CONTEXT GROWING ↑" : "SESSION ACTIVE"}
            </span>
            <ArabicText size={22} weight={600} color={BRAND_COLORS.offWhite}>
              تراكم الرسائل في نفس المحادثة
            </ArabicText>
          </div>
        </div>
      </WindowCard>

      {/* Corrected Context Separation Visualization */}
      <div
        style={{
          width: 880,
          display: "flex",
          gap: 16,
          alignItems: "stretch",
        }}
      >
        {/* Left: Accumulated Context Stack */}
        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 20,
            backgroundColor: CARD_SURFACE,
            border: `1.5px solid ${
              newChatActive ? CARD_BORDER : "rgba(255, 173, 36, 0.5)"
            }`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <ArabicText
            size={22}
            weight={700}
            align="right"
            color={BRAND_COLORS.orange}
          >
            محادثة واحدة طويلة (سياق متراكم)
          </ArabicText>
          {stackItems.map((item) => {
            const visible = stackP >= item.threshold;
            return (
              <div
                key={item.label}
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  backgroundColor: visible
                    ? "rgba(255, 173, 36, 0.10)"
                    : "rgba(255,255,255,0.02)",
                  border: `1px solid ${
                    visible ? "rgba(255, 173, 36, 0.45)" : CARD_BORDER
                  }`,
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 17,
                  color: visible ? item.color : BRAND_COLORS.mutedGray,
                  opacity: visible ? 1 : 0.25,
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Right: + New Chat -> Fresh Context (NOT resetting account limit) */}
        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 20,
            backgroundColor: newChatActive
              ? "rgba(41, 221, 224, 0.08)"
              : CARD_SURFACE,
            border: `1.5px solid ${
              newChatActive ? BRAND_COLORS.cyan : CARD_BORDER
            }`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 12,
            opacity: newChatActive ? 1 : 0.35,
            scale: `${newChatActive ? 0.96 + newChatP * 0.04 : 0.96}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 12,
                backgroundColor: "rgba(41, 221, 224, 0.16)",
                border: `1px solid ${BRAND_COLORS.cyan}`,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <NewChatIcon size={20} color={BRAND_COLORS.cyan} />
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 18,
                  fontWeight: 700,
                  color: BRAND_COLORS.cyan,
                }}
              >
                New Chat
              </span>
            </div>
            <ArabicText size={22} weight={700} color={BRAND_COLORS.cyan}>
              سياق جديد للمهمة
            </ArabicText>
          </div>

          <ArabicText
            size={21}
            weight={500}
            align="right"
            color={BRAND_COLORS.offWhite}
          >
            يفصل المهام ويقلل تراكم السياق غير الضروري
          </ArabicText>

          <div
            style={{
              padding: "8px 12px",
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.04)",
              border: `1px solid ${CARD_BORDER}`,
            }}
          >
            <ArabicText
              size={18}
              weight={500}
              align="right"
              color={BRAND_COLORS.mutedGray}
            >
              ملاحظة: يبدأ سياقًا نظيفًا (لا يصفّر عداد الاستخدام)
            </ArabicText>
          </div>
        </div>
      </div>
    </div>
  );
};
