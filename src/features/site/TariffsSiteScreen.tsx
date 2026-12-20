import { Text, View, type ViewStyle } from 'react-native';

import { useSession } from '@/auth';
import { palette } from '@/theme';
import { FlexCardBrand, useWebViewport } from '@/ui';

import { HERO_CARD_VARIANTS } from './InteractiveCard3D';
import { MagneticButton } from './MagneticButton';
import { useSiteCopy } from './siteI18n';
import { SiteCard, SiteShell } from './SiteShell';
import { getBankEntryUrl } from './webOrigin';

export function TariffsSiteScreen() {
  const { status } = useSession();
  const signedIn = status === 'signedIn';
  const { isDesktop, isMobile } = useWebViewport();
  const { copy } = useSiteCopy();
  const tr = copy.tariffs;

  const bankEntryUrl = getBankEntryUrl(signedIn);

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
          gap: isMobile ? 32 : 44,
        }}
      >
        {/* Header + 3 Tariff Cards */}
        <View style={{ gap: 24 }}>
          <View style={{ gap: 10, maxWidth: 680, width: '100%' }}>
            <Text
              style={{
                color: '#3FD49F',
                fontSize: 12,
                letterSpacing: 1.1,
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              {tr.eyebrow}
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
              {tr.title}
            </Text>
            <Text
              style={{
                color: '#9AB4AC',
                fontSize: 15.5,
                lineHeight: 24,
                fontFamily: 'Inter_400Regular',
              }}
            >
              {tr.subtitle}
            </Text>
          </View>

          <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 18 }}>
            {tr.cards.map((tariff) => {
              const skin =
                HERO_CARD_VARIANTS.find((v) => v.id === tariff.skinId) ?? HERO_CARD_VARIANTS[0];
              return (
                <SiteCard
                  key={tariff.skinId}
                  interactive
                  style={{
                    flex: 1,
                    padding: 22,
                    justifyContent: 'space-between',
                    gap: 20,
                    borderColor: tariff.accent
                      ? 'rgba(70, 207, 160, 0.38)'
                      : 'rgba(140, 209, 173, 0.15)',
                  }}
                >
                  <View style={{ gap: 16 }}>
                    <View
                      style={
                        {
                          width: '100%',
                          aspectRatio: 1.72,
                          borderRadius: 16,
                          padding: 16,
                          justifyContent: 'space-between',
                          backgroundImage: skin.gradient,
                          borderWidth: 1,
                          borderColor: skin.borderColor,
                          boxShadow: `0 16px 34px -14px rgba(0,0,0,0.65), 0 8px 24px -14px ${skin.glowColor}`,
                        } as unknown as ViewStyle
                      }
                    >
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <FlexCardBrand productName={tariff.name} size={20} color={skin.ink} />
                        <Text
                          style={{
                            color: skin.ink,
                            opacity: 0.72,
                            fontSize: 11,
                            fontFamily: 'Inter_600SemiBold',
                          }}
                        >
                          {`•• ${skin.last4}`}
                        </Text>
                      </View>

                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'flex-end',
                          justifyContent: 'space-between',
                        }}
                      >
                        <View>
                          <Text
                            style={{
                              color: skin.ink,
                              opacity: 0.65,
                              fontSize: 10,
                              fontFamily: 'Inter_500Medium',
                            }}
                          >
                            {tariff.badge}
                          </Text>
                          <Text
                            style={{
                              color: skin.ink,
                              fontSize: 17,
                              letterSpacing: -0.75,
                              fontFamily: 'Inter_700Bold',
                              marginTop: 2,
                            }}
                          >
                            {tariff.price}
                          </Text>
                        </View>
                        <View
                          style={
                            {
                              width: 28,
                              height: 20,
                              borderRadius: 4,
                              backgroundImage: `linear-gradient(135deg, ${palette.chipLight}, ${palette.chipMid})`,
                            } as unknown as ViewStyle
                          }
                        />
                      </View>
                    </View>

                    <View style={{ gap: 8 }}>
                      <Text
                        style={{
                          color: '#EEF8F4',
                          fontSize: 21,
                          letterSpacing: -0.95,
                          fontFamily: 'Inter_700Bold',
                        }}
                      >
                        {tariff.name.toLowerCase()}
                      </Text>
                      <Text
                        style={{
                          color: '#8FA9A0',
                          fontSize: 13.5,
                          lineHeight: 20,
                          fontFamily: 'Inter_400Regular',
                        }}
                      >
                        {tariff.subtitle}
                      </Text>
                    </View>

                    <View style={{ gap: 9 }}>
                      {tariff.features.map((feat) => (
                        <View
                          key={feat}
                          style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 9 }}
                        >
                          <Text style={{ color: '#3FD49F', fontSize: 12, marginTop: 2 }}>✓</Text>
                          <Text
                            style={{
                              flex: 1,
                              minWidth: 0,
                              color: '#CFE3DC',
                              fontSize: 13,
                              lineHeight: 19,
                              fontFamily: 'Inter_400Regular',
                            }}
                          >
                            {feat}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <MagneticButton
                    label={`${tr.openPrefix} ${tariff.name} →`}
                    href={isDesktop ? bankEntryUrl : '/download'}
                    newTab={isDesktop}
                    variant={tariff.accent ? 'accent' : 'secondary'}
                    size="md"
                  />
                </SiteCard>
              );
            })}
          </View>
        </View>

        {/* Clean Comparison Table */}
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
              {tr.compareEyebrow}
            </Text>
            <Text
              style={{
                color: '#EEF8F4',
                fontSize: isMobile ? 22 : 28,
                letterSpacing: -1.1,
                fontFamily: 'Inter_700Bold',
              }}
            >
              {tr.compareTitle}
            </Text>
          </View>

          <SiteCard style={{ padding: 0, overflow: 'hidden' }}>
            {!isMobile ? (
              <View
                style={{
                  flexDirection: 'row',
                  paddingHorizontal: 22,
                  paddingVertical: 15,
                  backgroundColor: 'rgba(63, 212, 159, 0.08)',
                  borderBottomWidth: 1,
                  borderBottomColor: 'rgba(140, 209, 173, 0.14)',
                }}
              >
                <Text style={{ flex: 2, color: '#8FA9A0', fontSize: 12, fontFamily: 'Inter_600SemiBold' }}>
                  {tr.paramCol}
                </Text>
                <Text
                  style={{
                    flex: 1,
                    color: '#EEF8F4',
                    fontSize: 13.5,
                    letterSpacing: -0.65,
                    fontFamily: 'Inter_700Bold',
                  }}
                >
                  flex mint
                </Text>
                <Text
                  style={{
                    flex: 1,
                    color: '#EEF8F4',
                    fontSize: 13.5,
                    letterSpacing: -0.65,
                    fontFamily: 'Inter_700Bold',
                  }}
                >
                  flex graphite
                </Text>
                <Text
                  style={{
                    flex: 1,
                    color: '#7EE7C2',
                    fontSize: 13.5,
                    letterSpacing: -0.65,
                    fontFamily: 'Inter_700Bold',
                  }}
                >
                  flex obsidian
                </Text>
              </View>
            ) : null}

            {tr.rows.map((row, idx) => (
              <View
                key={row.label}
                style={{
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: isMobile ? 8 : 12,
                  paddingHorizontal: 22,
                  paddingVertical: 14,
                  borderBottomWidth: idx < tr.rows.length - 1 ? 1 : 0,
                  borderBottomColor: 'rgba(255, 255, 255, 0.06)',
                }}
              >
                <Text
                  style={{
                    flex: isMobile ? undefined : 2,
                    color: '#DCECE6',
                    fontSize: 13,
                    fontFamily: 'Inter_600SemiBold',
                  }}
                >
                  {row.label}
                </Text>

                {isMobile ? (
                  <View style={{ gap: 4 }}>
                    <Text style={{ color: '#9AB4AC', fontSize: 12, fontFamily: 'Inter_400Regular' }}>
                      <Text style={{ color: '#EEF8F4', fontFamily: 'Inter_600SemiBold' }}>Mint: </Text>
                      {row.mint}
                    </Text>
                    <Text style={{ color: '#9AB4AC', fontSize: 12, fontFamily: 'Inter_400Regular' }}>
                      <Text style={{ color: '#EEF8F4', fontFamily: 'Inter_600SemiBold' }}>Graphite: </Text>
                      {row.graphite}
                    </Text>
                    <Text style={{ color: '#7EE7C2', fontSize: 12, fontFamily: 'Inter_500Medium' }}>
                      <Text style={{ fontFamily: 'Inter_700Bold' }}>Obsidian: </Text>
                      {row.obsidian}
                    </Text>
                  </View>
                ) : (
                  <>
                    <Text style={{ flex: 1, color: '#9AB4AC', fontSize: 12.5, fontFamily: 'Inter_400Regular' }}>
                      {row.mint}
                    </Text>
                    <Text style={{ flex: 1, color: '#CFE3DC', fontSize: 12.5, fontFamily: 'Inter_500Medium' }}>
                      {row.graphite}
                    </Text>
                    <Text style={{ flex: 1, color: '#7EE7C2', fontSize: 12.5, fontFamily: 'Inter_600SemiBold' }}>
                      {row.obsidian}
                    </Text>
                  </>
                )}
              </View>
            ))}
          </SiteCard>
        </View>
      </View>
    </SiteShell>
  );
}
