import { useState } from 'react';
import { Pressable, Text, View, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useWebViewport } from '@/ui';

import { useSiteCopy } from './siteI18n';
import { SiteCard, SiteShell } from './SiteShell';

/** Изогнутая пунктирная SVG-стрелка между карточками на разных высотах */
function DashedFlowArrow({
  vertical,
  tone,
  direction = 'down',
  offsetTop = 0,
}: {
  vertical: boolean;
  tone: 'mint' | 'purple';
  direction?: 'down' | 'up';
  offsetTop?: number;
}) {
  const color = tone === 'mint' ? '#46CFA0' : '#B7A7F5';

  if (vertical) {
    return (
      <View style={{ alignItems: 'center', justifyContent: 'center', height: 34 }}>
        <Svg width={24} height={34} viewBox="0 0 24 34" {...({ 'aria-hidden': true } as object)}>
          <Path
            d="M12 2V27"
            stroke={color}
            strokeOpacity={0.75}
            strokeWidth={2}
            strokeDasharray="5 4"
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M7 22.5L12 29L17 22.5"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      </View>
    );
  }

  const isUp = direction === 'up';

  return (
    <View
      style={{
        width: 58,
        height: 86,
        marginTop: offsetTop,
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Svg width={58} height={86} viewBox="0 0 58 86" {...({ 'aria-hidden': true } as object)}>
        {isUp ? (
          <>
            <Path
              d="M4 66 C 28 66, 28 24, 51 24"
              stroke={color}
              strokeOpacity={0.78}
              strokeWidth={2}
              strokeDasharray="5 5"
              strokeLinecap="round"
              fill="none"
            />
            <Path
              d="M44.5 18.5 L 52.5 24 L 44.5 29.5"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </>
        ) : (
          <>
            <Path
              d="M4 16 C 28 16, 28 68, 51 68"
              stroke={color}
              strokeOpacity={0.78}
              strokeWidth={2}
              strokeDasharray="5 5"
              strokeLinecap="round"
              fill="none"
            />
            <Path
              d="M44.5 62.5 L 52.5 68 L 44.5 73.5"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </>
        )}
      </Svg>
    </View>
  );
}

export function TechSiteScreen() {
  const { isDesktop, isMobile } = useWebViewport();
  const { copy } = useSiteCopy();
  const tc = copy.tech;

  const [authLevel, setAuthLevel] = useState<1 | 2>(1);
  const nodes = authLevel === 1 ? tc.level1Nodes : tc.level2Nodes;
  const isMint = authLevel === 1;
  const tone = isMint ? 'mint' : 'purple';
  const stepOffsets = isDesktop ? [0, 64, 32] : [0, 0, 0];

  return (
    <SiteShell>
      <View
        {...({ dataSet: { flex: 'page-enter' } } as object)}
        style={{
          width: '100%',
          maxWidth: 1180,
          alignSelf: 'center',
          paddingHorizontal: isMobile ? 16 : 32,
          paddingTop: isMobile ? 28 : 48,
          gap: isMobile ? 36 : 48,
        }}
      >
        {/* 1. Header + Stepped Interactive Token Flow */}
        <View style={{ gap: 20 }}>
          <View style={{ gap: 10, maxWidth: 680, width: '100%' }}>
            <Text
              style={{
                color: '#3FD49F',
                fontSize: 12,
                letterSpacing: 1.1,
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              {tc.eyebrow}
            </Text>
            <Text
              style={{
                color: '#EEF8F4',
                fontSize: isMobile ? 30 : 44,
                lineHeight: isMobile ? 36 : 50,
                letterSpacing: isMobile ? -1.3 : -2.0,
                fontFamily: 'Inter_700Bold',
              }}
            >
              {tc.title}
            </Text>
            <Text
              style={{
                color: '#9AB4AC',
                fontSize: 15.5,
                lineHeight: 24,
                fontFamily: 'Inter_400Regular',
              }}
            >
              {tc.subtitle}
            </Text>
          </View>

          <SiteCard style={{ padding: isMobile ? 20 : 32, gap: 28 }}>
            <View
              style={{
                flexDirection: isMobile ? 'column' : 'row',
                flexWrap: isMobile ? 'nowrap' : 'wrap',
                alignItems: isMobile ? 'flex-start' : 'center',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <View style={{ gap: 4, flexShrink: 1, minWidth: 0, maxWidth: '100%' }}>
                <Text
                  style={{
                    color: isMint ? '#7EE7C2' : '#C7B8F0',
                    fontSize: 11.5,
                    letterSpacing: 1,
                    fontFamily: 'Inter_600SemiBold',
                  }}
                >
                  {tc.authEyebrow}
                </Text>
                <Text style={{ color: '#EEF8F4', fontSize: 21, letterSpacing: -0.85, fontFamily: 'Inter_700Bold' }}>
                  {tc.authTitle}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  gap: 6,
                  padding: 4,
                  borderRadius: 14,
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderWidth: 1,
                  borderColor: 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <Pressable
                  onPress={() => setAuthLevel(1)}
                  style={{
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    borderRadius: 10,
                    backgroundColor: authLevel === 1 ? '#248C66' : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      color: authLevel === 1 ? '#FFFFFF' : '#9AB4AC',
                      fontSize: 12.5,
                      fontFamily: 'Inter_600SemiBold',
                    }}
                  >
                    {tc.level1Tab}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setAuthLevel(2)}
                  style={{
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    borderRadius: 10,
                    backgroundColor: authLevel === 2 ? '#6D54B5' : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      color: authLevel === 2 ? '#FFFFFF' : '#9AB4AC',
                      fontSize: 12.5,
                      fontFamily: 'Inter_600SemiBold',
                    }}
                  >
                    {tc.level2Tab}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* 3 виджета волной + пунктирные изогнутые стрелки */}
            <View
              style={{
                flexDirection: isDesktop ? 'row' : 'column',
                alignItems: isDesktop ? 'flex-start' : 'stretch',
                paddingBottom: isDesktop ? 10 : 0,
              }}
            >
              <View
                {...({ dataSet: { flex: 'vol-interactive' } } as object)}
                style={{
                  flex: 1,
                  marginTop: stepOffsets[0],
                  padding: 20,
                  borderRadius: 20,
                  gap: 10,
                  backgroundColor: isMint
                    ? 'rgba(255, 255, 255, 0.04)'
                    : 'rgba(176, 160, 240, 0.08)',
                  borderWidth: 1,
                  borderColor: isMint
                    ? 'rgba(63, 212, 159, 0.28)'
                    : 'rgba(176, 160, 240, 0.34)',
                }}
              >
                <Text
                  style={{
                    color: isMint ? '#3FD49F' : '#C7B8F0',
                    fontSize: 11,
                    fontFamily: 'Inter_700Bold',
                  }}
                >
                  {nodes[0].step}
                </Text>
                <Text style={{ color: '#EEF8F4', fontSize: 15.5, fontFamily: 'Inter_700Bold' }}>
                  {nodes[0].title}
                </Text>
                <Text
                  style={{
                    color: isMint ? '#9AB4AC' : '#BEB9D6',
                    fontSize: 13,
                    lineHeight: 20,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {nodes[0].desc}
                </Text>
              </View>

              <DashedFlowArrow vertical={!isDesktop} tone={tone} direction="down" offsetTop={42} />

              <View
                {...({ dataSet: { flex: 'vol-interactive' } } as object)}
                style={{
                  flex: 1,
                  marginTop: stepOffsets[1],
                  padding: 20,
                  borderRadius: 20,
                  gap: 10,
                  backgroundColor: isMint
                    ? 'rgba(255, 255, 255, 0.04)'
                    : 'rgba(176, 160, 240, 0.08)',
                  borderWidth: 1,
                  borderColor: isMint
                    ? 'rgba(63, 212, 159, 0.28)'
                    : 'rgba(176, 160, 240, 0.34)',
                }}
              >
                <Text
                  style={{
                    color: isMint ? '#3FD49F' : '#C7B8F0',
                    fontSize: 11,
                    fontFamily: 'Inter_700Bold',
                  }}
                >
                  {nodes[1].step}
                </Text>
                <Text style={{ color: '#EEF8F4', fontSize: 15.5, fontFamily: 'Inter_700Bold' }}>
                  {nodes[1].title}
                </Text>
                <Text
                  style={{
                    color: isMint ? '#9AB4AC' : '#BEB9D6',
                    fontSize: 13,
                    lineHeight: 20,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {nodes[1].desc}
                </Text>
              </View>

              <DashedFlowArrow vertical={!isDesktop} tone={tone} direction="up" offsetTop={62} />

              <View
                {...({ dataSet: { flex: 'vol-interactive' } } as object)}
                style={{
                  flex: 1,
                  marginTop: stepOffsets[2],
                  padding: 20,
                  borderRadius: 20,
                  gap: 10,
                  backgroundColor: isMint
                    ? 'rgba(255, 255, 255, 0.04)'
                    : 'rgba(176, 160, 240, 0.08)',
                  borderWidth: 1,
                  borderColor: isMint
                    ? 'rgba(63, 212, 159, 0.28)'
                    : 'rgba(176, 160, 240, 0.34)',
                }}
              >
                <Text
                  style={{
                    color: isMint ? '#3FD49F' : '#C7B8F0',
                    fontSize: 11,
                    fontFamily: 'Inter_700Bold',
                  }}
                >
                  {nodes[2].step}
                </Text>
                <Text style={{ color: '#EEF8F4', fontSize: 15.5, fontFamily: 'Inter_700Bold' }}>
                  {nodes[2].title}
                </Text>
                <Text
                  style={{
                    color: isMint ? '#9AB4AC' : '#BEB9D6',
                    fontSize: 13,
                    lineHeight: 20,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {nodes[2].desc}
                </Text>
              </View>
            </View>
          </SiteCard>
        </View>

        {/* 2. Deep Engineering Pillars */}
        <View style={{ gap: 20 }}>
          <View style={{ gap: 4 }}>
            <Text
              style={{
                color: '#3FD49F',
                fontSize: 12,
                letterSpacing: 1.1,
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              {tc.pillarsEyebrow}
            </Text>
            <Text
              style={{
                color: '#EEF8F4',
                fontSize: isMobile ? 22 : 28,
                letterSpacing: -1.1,
                fontFamily: 'Inter_700Bold',
              }}
            >
              {tc.pillarsTitle}
            </Text>
          </View>

          <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 18 }}>
            {tc.pillars.map((pillar) => (
              <SiteCard key={pillar.title} interactive style={{ flex: 1, padding: 24, gap: 16 }}>
                <View style={{ gap: 6 }}>
                  <Text
                    style={{
                      color: '#3FD49F',
                      fontSize: 11,
                      letterSpacing: 0.9,
                      fontFamily: 'Inter_600SemiBold',
                    }}
                  >
                    {pillar.eyebrow}
                  </Text>
                  <Text style={{ color: '#EEF8F4', fontSize: 18, letterSpacing: -0.7, fontFamily: 'Inter_700Bold' }}>
                    {pillar.title}
                  </Text>
                  <Text style={{ color: '#7EE7C2', fontSize: 12, fontFamily: 'Inter_500Medium' }}>
                    {pillar.metric}
                  </Text>
                </View>

                <View style={{ gap: 10 }}>
                  {pillar.points.map((pt) => (
                    <View key={pt} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                      <Text style={{ color: '#3FD49F', fontSize: 12, marginTop: 2 }}>—</Text>
                      <Text
                        style={{
                          flex: 1,
                          minWidth: 0,
                          color: '#9AB4AC',
                          fontSize: 13,
                          lineHeight: 20,
                          fontFamily: 'Inter_400Regular',
                        }}
                      >
                        {pt}
                      </Text>
                    </View>
                  ))}
                </View>
              </SiteCard>
            ))}
          </View>
        </View>

        {/* 3. Unified Horizontal Stack Matrix */}
        <View style={{ gap: 20 }}>
          <View style={{ gap: 4 }}>
            <Text
              style={{
                color: '#3FD49F',
                fontSize: 12,
                letterSpacing: 1.1,
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              {tc.stackEyebrow}
            </Text>
            <Text
              style={{
                color: '#EEF8F4',
                fontSize: isMobile ? 22 : 28,
                letterSpacing: -1.1,
                fontFamily: 'Inter_700Bold',
              }}
            >
              {tc.stackTitle}
            </Text>
          </View>

          <SiteCard style={{ padding: 0, overflow: 'hidden' }}>
            {tc.stackGroups.map((group, idx) => (
              <View
                key={group.title}
                style={{
                  paddingHorizontal: isMobile ? 20 : 28,
                  paddingVertical: 20,
                  flexDirection: isDesktop ? 'row' : 'column',
                  alignItems: isDesktop ? 'center' : 'flex-start',
                  justifyContent: 'space-between',
                  gap: isDesktop ? 28 : 12,
                  borderBottomWidth: idx < tc.stackGroups.length - 1 ? 1 : 0,
                  borderBottomColor: 'rgba(140, 209, 173, 0.12)',
                }}
              >
                <View style={{ width: isDesktop ? 260 : undefined, gap: 3 }}>
                  <Text style={{ color: '#EEF8F4', fontSize: 15.5, fontFamily: 'Inter_700Bold' }}>
                    {group.title}
                  </Text>
                  <Text style={{ color: '#8FA9A0', fontSize: 12.5, fontFamily: 'Inter_400Regular' }}>
                    {group.subtitle}
                  </Text>
                </View>

                <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {group.items.map((tech) => (
                    <View
                      key={tech}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 11,
                        backgroundColor: 'rgba(63, 212, 159, 0.10)',
                        borderWidth: 1,
                        borderColor: 'rgba(63, 212, 159, 0.18)',
                      }}
                    >
                      <Text style={{ color: '#A9DFCA', fontSize: 12, fontFamily: 'Inter_500Medium' }}>
                        {tech}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </SiteCard>
        </View>

        {/* 4. Team Section */}
        <View style={{ gap: 20 }}>
          <View
            style={{
              flexDirection: isMobile ? 'column' : 'row',
              flexWrap: isMobile ? 'nowrap' : 'wrap',
              alignItems: isMobile ? 'flex-start' : 'flex-end',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <View style={{ gap: 4, flexShrink: 1, minWidth: 0, maxWidth: '100%' }}>
              <Text
                style={{
                  color: '#3FD49F',
                  fontSize: 12,
                  letterSpacing: 1.1,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {tc.teamEyebrow}
              </Text>
              <Text
                style={{
                  color: '#EEF8F4',
                  fontSize: isMobile ? 22 : 28,
                  letterSpacing: -1.1,
                  fontFamily: 'Inter_700Bold',
                }}
              >
                {tc.teamTitle}
              </Text>
            </View>
            <Text style={{ color: '#8FA9A0', fontSize: 13, fontFamily: 'Inter_400Regular' }}>
              {tc.teamMeta}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
            {tc.team.map((member) => (
              <SiteCard
                key={member.id}
                style={{
                  flexBasis: isDesktop ? '23%' : isMobile ? '100%' : '47%',
                  flexGrow: 1,
                  padding: 20,
                  gap: 14,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View
                    style={
                      {
                        width: 42,
                        height: 42,
                        borderRadius: 13,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundImage: member.gradient,
                      } as ViewStyle
                    }
                  >
                    <Text style={{ color: '#FFFFFF', fontSize: 13, fontFamily: 'Inter_700Bold' }}>
                      {member.short}
                    </Text>
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={{ color: '#EEF8F4', fontSize: 14.5, fontFamily: 'Inter_700Bold' }}>
                      {member.name}
                    </Text>
                    <Text
                      style={{
                        color: '#7EE7C2',
                        fontSize: 11.5,
                        marginTop: 2,
                        fontFamily: 'Inter_500Medium',
                      }}
                    >
                      {member.role}
                    </Text>
                  </View>
                </View>

                <Text
                  style={{
                    color: '#8FA9A0',
                    fontSize: 12.5,
                    lineHeight: 19,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {member.area}
                </Text>
              </SiteCard>
            ))}
          </View>
        </View>
      </View>
    </SiteShell>
  );
}
