import { useState } from 'react';
import { Pressable, Text, View, type ViewStyle } from 'react-native';

import { useSession } from '@/auth';
import { FlexWordmark, useWebViewport } from '@/ui';

import { InteractiveCard3D } from './InteractiveCard3D';
import { MagneticButton } from './MagneticButton';
import { RATES_TICKER, type SearchDemoKey } from './siteData';
import { useSiteCopy } from './siteI18n';
import { SiteLink } from './SiteLink';
import { SiteCard, SiteShell } from './SiteShell';
import { getBankEntryUrl } from './webOrigin';

export function HomeSiteScreen() {
  const { status } = useSession();
  const signedIn = status === 'signedIn';
  const { isDesktop, isMobile } = useWebViewport();
  const { copy } = useSiteCopy();
  const h = copy.home;

  const [searchDemo, setSearchDemo] = useState<SearchDemoKey>('Coffee');
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [aiOpen, setAiOpen] = useState(false);

  const bankEntryUrl = getBankEntryUrl(signedIn);
  const searchResults = h.searchSamples[searchDemo];

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const renderTickerHalf = (halfKey: string) =>
    [...RATES_TICKER, ...RATES_TICKER].map((item, index) => (
      <View
        key={`${halfKey}-${item.pair}-${index}`}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          marginRight: 14,
          paddingHorizontal: 16,
          paddingVertical: 7,
          borderRadius: 999,
          backgroundColor: '#10211C',
          borderWidth: 1,
          borderColor: 'rgba(140, 209, 173, 0.15)',
        }}
      >
        <Text style={{ color: '#EEF8F4', fontSize: 12, fontFamily: 'Inter_600SemiBold' }}>
          {item.pair}
        </Text>
        <Text style={{ color: '#CFE3DC', fontSize: 12, fontFamily: 'Inter_500Medium' }}>
          {item.price}
        </Text>
        <Text
          style={{
            color: item.up ? '#46CFA0' : '#EB6B70',
            fontSize: 12,
            fontFamily: 'Inter_600SemiBold',
          }}
        >
          {item.change}
        </Text>
      </View>
    ));

  return (
    <SiteShell aiOpen={aiOpen} onAiOpenChange={setAiOpen}>
      <View {...({ dataSet: { flex: 'page-enter' } } as object)}>
        {/* HERO SECTION */}
        <View
          style={{
            width: '100%',
            maxWidth: 1180,
            alignSelf: 'center',
            paddingHorizontal: isMobile ? 16 : 32,
            paddingTop: isMobile ? 32 : 56,
            paddingBottom: isMobile ? 36 : 56,
            flexDirection: isDesktop ? 'row' : 'column',
            alignItems: isDesktop ? 'center' : 'stretch',
            gap: isDesktop ? 44 : 36,
          }}
        >
          <View style={{ flex: isDesktop ? 7 : undefined, gap: 20, minWidth: 0, width: isDesktop ? undefined : '100%' }}>
            <View
              style={{
                alignSelf: 'flex-start',
                maxWidth: '100%',
                paddingHorizontal: 14,
                paddingVertical: 6,
                borderRadius: 999,
                backgroundColor: 'rgba(63, 212, 159, 0.12)',
                borderWidth: 1,
                borderColor: 'rgba(63, 212, 159, 0.24)',
              }}
            >
              <Text style={{ color: '#7EE7C2', fontSize: 12, fontFamily: 'Inter_600SemiBold' }}>
                {h.badge}
              </Text>
            </View>

            <Text
              style={{
                color: '#EEF8F4',
                fontSize: isMobile ? 32 : 52,
                lineHeight: isMobile ? 38 : 58,
                letterSpacing: isMobile ? -1.4 : -2.4,
                fontFamily: 'Inter_700Bold',
              }}
            >
              {h.heroTitleLead}
              <Text style={{ color: '#46CFA0' }}>{h.heroTitleAccent}</Text>
            </Text>

            <Text
              style={{
                color: '#9AB4AC',
                fontSize: isMobile ? 15 : 16.5,
                lineHeight: 25,
                maxWidth: isMobile ? '100%' : 580,
                fontFamily: 'Inter_400Regular',
              }}
            >
              {h.heroDesc}
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingTop: 4 }}>
              {isDesktop ? (
                <>
                  <MagneticButton label={h.ctaBank} href={bankEntryUrl} newTab variant="accent" size="lg" />
                  <MagneticButton
                    label={h.ctaDownload}
                    href="/download"
                    variant="secondary"
                    size="lg"
                  />
                </>
              ) : (
                <>
                  <MagneticButton
                    label={h.ctaDownload}
                    href="/download"
                    variant="accent"
                    size="lg"
                  />
                  <MagneticButton
                    label={copy.chrome.nav.tariffs}
                    href="/tariffs"
                    variant="secondary"
                    size="lg"
                  />
                </>
              )}
            </View>

            {/* Quick Trust Metrics */}
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 12,
                paddingTop: 8,
                maxWidth: 460,
              }}
            >
              {h.metrics.map(([val, lbl]) => (
                <View
                  key={val}
                  style={{
                    flex: 1,
                    minWidth: 120,
                    borderRadius: 16,
                    paddingHorizontal: 14,
                    paddingVertical: 11,
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderWidth: 1,
                    borderColor: 'rgba(140, 209, 173, 0.14)',
                  }}
                >
                  <Text style={{ color: '#EEF8F4', fontSize: 14, fontFamily: 'Inter_700Bold' }}>
                    {val}
                  </Text>
                  <Text
                    style={{
                      color: '#8FA9A0',
                      fontSize: 11,
                      marginTop: 2,
                      fontFamily: 'Inter_400Regular',
                    }}
                  >
                    {lbl}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ flex: isDesktop ? 5 : undefined, alignItems: 'center' }}>
            <InteractiveCard3D />
          </View>
        </View>

        {/* CONTINUOUS SEAMLESS LIVE RATES MARQUEE */}
        <View
          style={{
            width: '100%',
            overflow: 'hidden',
            paddingVertical: 13,
            borderTopWidth: 1,
            borderBottomWidth: 1,
            borderColor: 'rgba(140, 209, 173, 0.14)',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <View {...({ dataSet: { flex: 'marquee' } } as object)}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {renderTickerHalf('h1')}
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {renderTickerHalf('h2')}
            </View>
          </View>
        </View>

        {/* BENTO ECOSYSTEM */}
        <View
          style={{
            width: '100%',
            maxWidth: 1180,
            alignSelf: 'center',
            paddingHorizontal: isMobile ? 16 : 32,
            paddingTop: 52,
            gap: 24,
          }}
        >
          <View
            style={{
              flexDirection: isMobile ? 'column' : 'row',
              flexWrap: isMobile ? 'nowrap' : 'wrap',
              alignItems: isMobile ? 'flex-start' : 'flex-end',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <View style={{ flexShrink: 1, minWidth: 0, maxWidth: '100%' }}>
              <Text
                style={{
                  color: '#3FD49F',
                  fontSize: 12,
                  letterSpacing: 1.1,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {h.ecoEyebrow}
              </Text>
              <Text
                style={{
                  color: '#EEF8F4',
                  fontSize: isMobile ? 24 : 32,
                  fontFamily: 'Inter_700Bold',
                  marginTop: 4,
                  letterSpacing: isMobile ? -1.0 : -1.4,
                }}
              >
                {h.ecoTitle}
              </Text>
            </View>
            <SiteLink href="/tech">
              <Text style={{ color: '#3FD49F', fontSize: 13, fontFamily: 'Inter_600SemiBold' }}>
                {h.ecoLink}
              </Text>
            </SiteLink>
          </View>

          {/* Row 1 */}
          <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 16 }}>
            <SiteCard
              interactive
              style={{ flex: isDesktop ? 7 : undefined, justifyContent: 'space-between', gap: 18 }}
            >
              <View style={{ gap: 10 }}>
                <View
                  style={{
                    alignSelf: 'flex-start',
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                    backgroundColor: 'rgba(63, 212, 159, 0.12)',
                  }}
                >
                  <Text style={{ color: '#7EE7C2', fontSize: 11.5, fontFamily: 'Inter_600SemiBold' }}>
                    {h.cardsBadge}
                  </Text>
                </View>
                <Text style={{ color: '#EEF8F4', fontSize: 20, letterSpacing: -0.8, fontFamily: 'Inter_700Bold' }}>
                  {h.cardsTitle}
                </Text>
                <Text
                  style={{
                    color: '#8FA9A0',
                    fontSize: 14,
                    lineHeight: 22,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {h.cardsDesc}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {h.cardsTags.map((tag) => (
                  <View
                    key={tag}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 12,
                      backgroundColor: 'rgba(63, 212, 159, 0.10)',
                      borderWidth: 1,
                      borderColor: 'rgba(63, 212, 159, 0.16)',
                    }}
                  >
                    <Text style={{ color: '#7EE7C2', fontSize: 12, fontFamily: 'Inter_500Medium' }}>
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
            </SiteCard>

            <SiteCard
              interactive
              style={{ flex: isDesktop ? 5 : undefined, justifyContent: 'space-between', gap: 18 }}
            >
              <View style={{ gap: 10 }}>
                <View
                  style={{
                    alignSelf: 'flex-start',
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                    backgroundColor: 'rgba(176, 160, 240, 0.18)',
                  }}
                >
                  <Text style={{ color: '#C7B8F0', fontSize: 11.5, fontFamily: 'Inter_600SemiBold' }}>
                    {h.cryptoBadge}
                  </Text>
                </View>
                <Text style={{ color: '#EEF8F4', fontSize: 20, letterSpacing: -0.8, fontFamily: 'Inter_700Bold' }}>
                  {h.cryptoTitle}
                </Text>
                <Text
                  style={{
                    color: '#8FA9A0',
                    fontSize: 14,
                    lineHeight: 22,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {h.cryptoDesc}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View
                  style={{
                    flex: 1,
                    padding: 13,
                    borderRadius: 16,
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderWidth: 1,
                    borderColor: 'rgba(255, 255, 255, 0.07)',
                  }}
                >
                  <Text style={{ color: '#8FA9A0', fontSize: 11.5, fontFamily: 'Inter_400Regular' }}>
                    {h.btcPortfolioLabel}
                  </Text>
                  <Text
                    style={{
                      color: '#46CFA0',
                      fontSize: 17,
                      fontFamily: 'Inter_700Bold',
                      marginTop: 4,
                    }}
                  >
                    +18.4%
                  </Text>
                </View>
                <View
                  style={{
                    flex: 1,
                    padding: 13,
                    borderRadius: 16,
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderWidth: 1,
                    borderColor: 'rgba(255, 255, 255, 0.07)',
                  }}
                >
                  <Text style={{ color: '#8FA9A0', fontSize: 11.5, fontFamily: 'Inter_400Regular' }}>
                    {h.earnLabel}
                  </Text>
                  <Text
                    style={{
                      color: '#C7B8F0',
                      fontSize: 17,
                      fontFamily: 'Inter_700Bold',
                      marginTop: 4,
                    }}
                  >
                    {h.earnValue}
                  </Text>
                </View>
              </View>
            </SiteCard>
          </View>

          {/* Row 2 */}
          <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 16 }}>
            <SiteCard
              interactive
              style={{ flex: isDesktop ? 5 : undefined, justifyContent: 'space-between', gap: 18 }}
            >
              <View style={{ gap: 10 }}>
                <View
                  style={{
                    alignSelf: 'flex-start',
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                    backgroundColor: 'rgba(111, 168, 240, 0.16)',
                  }}
                >
                  <Text style={{ color: '#8AC0FF', fontSize: 11.5, fontFamily: 'Inter_600SemiBold' }}>
                    {h.chatBadge}
                  </Text>
                </View>
                <Text style={{ color: '#EEF8F4', fontSize: 20, letterSpacing: -0.8, fontFamily: 'Inter_700Bold' }}>
                  {h.chatTitle}
                </Text>
                <Text
                  style={{
                    color: '#8FA9A0',
                    fontSize: 14,
                    lineHeight: 22,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {h.chatDesc}
                </Text>
              </View>

              <View
                style={
                  {
                    borderRadius: 16,
                    padding: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundImage:
                      'linear-gradient(135deg, rgba(36,140,102,0.22), rgba(47,181,176,0.14))',
                    borderWidth: 1,
                    borderColor: 'rgba(63, 212, 159, 0.25)',
                  } as ViewStyle
                }
              >
                <View>
                  <Text style={{ color: '#EEF8F4', fontSize: 12.5, fontFamily: 'Inter_600SemiBold' }}>
                    {h.chatEnvelopeTitle}
                  </Text>
                  <Text
                    style={{
                      color: '#8FA9A0',
                      fontSize: 11.5,
                      marginTop: 2,
                      fontFamily: 'Inter_400Regular',
                    }}
                  >
                    {h.chatEnvelopeMeta}
                  </Text>
                </View>
                <Text style={{ color: '#46CFA0', fontSize: 14, fontFamily: 'Inter_700Bold' }}>
                  +25 USDT
                </Text>
              </View>
            </SiteCard>

            {/* Card 4: Interactive Unified Smart Search */}
            <SiteCard
              interactive
              style={{ flex: isDesktop ? 7 : undefined, justifyContent: 'space-between', gap: 16 }}
            >
              <View style={{ gap: 10 }}>
                <View
                  style={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <View
                    style={{
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 999,
                      backgroundColor: 'rgba(63, 212, 159, 0.12)',
                    }}
                  >
                    <Text style={{ color: '#7EE7C2', fontSize: 11.5, fontFamily: 'Inter_600SemiBold' }}>
                      {h.searchBadge}
                    </Text>
                  </View>

                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text style={{ color: '#8FA9A0', fontSize: 11.5, fontFamily: 'Inter_400Regular' }}>
                      {h.searchTry}
                    </Text>
                    {(['Coffee', 'BTC', '7421'] as SearchDemoKey[]).map((key) => {
                      const active = searchDemo === key;
                      return (
                        <Pressable
                          key={key}
                          onPress={() => setSearchDemo(key)}
                          style={{
                            paddingHorizontal: 10,
                            paddingVertical: 4,
                            borderRadius: 8,
                            backgroundColor: active ? '#248C66' : 'rgba(255, 255, 255, 0.06)',
                          }}
                        >
                          <Text
                            style={{
                              color: active ? '#FFFFFF' : '#9AB4AC',
                              fontSize: 11.5,
                              fontFamily: 'Inter_600SemiBold',
                            }}
                          >
                            {key}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                <Text style={{ color: '#EEF8F4', fontSize: 20, letterSpacing: -0.8, fontFamily: 'Inter_700Bold' }}>
                  {h.searchTitle}
                </Text>
                <Text
                  style={{
                    color: '#8FA9A0',
                    fontSize: 14,
                    lineHeight: 22,
                    fontFamily: 'Inter_400Regular',
                  }}
                >
                  {h.searchDesc}
                </Text>
              </View>

              <View style={{ gap: 8 }}>
                {searchResults.map((row) => (
                  <View
                    key={row.title}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      paddingHorizontal: 14,
                      paddingVertical: 11,
                      borderRadius: 16,
                      backgroundColor: 'rgba(255, 255, 255, 0.035)',
                      borderWidth: 1,
                      borderColor: 'rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                      <View
                        style={{
                          paddingHorizontal: 8,
                          paddingVertical: 3,
                          borderRadius: 7,
                          backgroundColor: 'rgba(63, 212, 159, 0.14)',
                        }}
                      >
                        <Text
                          style={{ color: '#7EE7C2', fontSize: 10.5, fontFamily: 'Inter_600SemiBold' }}
                        >
                          {row.tag}
                        </Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          numberOfLines={1}
                          style={{ color: '#EEF8F4', fontSize: 12.5, fontFamily: 'Inter_600SemiBold' }}
                        >
                          {row.title}
                        </Text>
                        <Text
                          style={{
                            color: '#8FA9A0',
                            fontSize: 11,
                            marginTop: 1,
                            fontFamily: 'Inter_400Regular',
                          }}
                        >
                          {row.meta}
                        </Text>
                      </View>
                    </View>
                    <Text style={{ color: '#CFE3DC', fontSize: 12.5, fontFamily: 'Inter_600SemiBold' }}>
                      {row.val}
                    </Text>
                  </View>
                ))}
              </View>
            </SiteCard>
          </View>
        </View>

        {/* FLEX AI SHOWCASE */}
        <View
          style={{
            width: '100%',
            maxWidth: 1180,
            alignSelf: 'center',
            paddingHorizontal: isMobile ? 16 : 32,
            paddingTop: 64,
            gap: 24,
          }}
        >
          <View
            style={{
              flexDirection: isDesktop ? 'row' : 'column',
              alignItems: isDesktop ? 'flex-end' : 'flex-start',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <View style={{ flex: 1, minWidth: 0, maxWidth: 740, gap: 8 }}>
              <Text
                style={{
                  color: '#5CE1E6',
                  fontSize: 12,
                  letterSpacing: 1.1,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {h.aiSection.eyebrow}
              </Text>
              <Text
                style={{
                  color: '#EEF8F4',
                  fontSize: isMobile ? 24 : 34,
                  lineHeight: isMobile ? 30 : 40,
                  fontFamily: 'Inter_700Bold',
                  letterSpacing: isMobile ? -1.0 : -1.5,
                }}
              >
                {h.aiSection.title}
              </Text>
              <Text
                style={{
                  color: '#9AB4AC',
                  fontSize: 14.5,
                  lineHeight: 22,
                  fontFamily: 'Inter_400Regular',
                }}
              >
                {h.aiSection.subtitle}
              </Text>
            </View>

            <MagneticButton
              label={h.aiSection.ctaTry}
              onPress={() => setAiOpen(true)}
              variant="accent"
              size="md"
            />
          </View>

          <View
            style={{
              flexDirection: isDesktop ? 'row' : 'column',
              alignItems: 'stretch',
              gap: 18,
            }}
          >
            {/* Левая колонка: живой футуристичный макет виджета Flex AI */}
            <View
              style={
                {
                  flex: isDesktop ? 5 : undefined,
                  borderRadius: 24,
                  overflow: 'hidden',
                  backgroundColor: '#0D221D',
                  backgroundImage:
                    'linear-gradient(140deg, rgba(16, 48, 40, 0.96) 0%, rgba(10, 24, 24, 0.98) 55%, rgba(18, 32, 48, 0.96) 100%)',
                  borderWidth: 1,
                  borderColor: 'rgba(63, 212, 159, 0.36)',
                  boxShadow:
                    '0 24px 54px -20px rgba(0, 0, 0, 0.8), 0 0 36px -12px rgba(63, 212, 159, 0.24), inset 0 1px 0 rgba(126, 231, 194, 0.20)',
                } as ViewStyle
              }
            >
              <View
                style={
                  {
                    height: 2,
                    width: '100%',
                    backgroundImage:
                      'linear-gradient(90deg, transparent 0%, #3FD49F 30%, #5CE1E6 65%, #A78BFA 90%, transparent 100%)',
                  } as ViewStyle
                }
              />
              <View style={{ padding: 22, gap: 14, flex: 1, justifyContent: 'space-between' }}>
                <View style={{ gap: 14 }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <View
                        style={
                          {
                            width: 8,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: '#3FD49F',
                            boxShadow: '0 0 10px #3FD49F',
                          } as ViewStyle
                        }
                      />
                      <FlexWordmark
                        size={19}
                        color="#EEF8F4"
                        suffix="ai"
                        suffixColor="#7EE7C2"
                      />
                    </View>
                    <View
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 3,
                        borderRadius: 999,
                        backgroundColor: 'rgba(92, 225, 230, 0.14)',
                        borderWidth: 1,
                        borderColor: 'rgba(92, 225, 230, 0.28)',
                      }}
                    >
                      <Text style={{ color: '#8CEEF0', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                        {h.aiSection.previewBadge}
                      </Text>
                    </View>
                  </View>

                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    <View
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: 999,
                        backgroundColor: 'rgba(63, 212, 159, 0.16)',
                        borderWidth: 1,
                        borderColor: 'rgba(63, 212, 159, 0.36)',
                      }}
                    >
                      <Text style={{ color: '#7EE7C2', fontSize: 11.5, fontFamily: 'Inter_600SemiBold' }}>
                        {h.aiSection.previewDelta}
                      </Text>
                    </View>
                    <View
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: 999,
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        borderWidth: 1,
                        borderColor: 'rgba(140, 209, 173, 0.20)',
                      }}
                    >
                      <Text style={{ color: '#D6F2EE', fontSize: 11.5, fontFamily: 'Inter_600SemiBold' }}>
                        {h.aiSection.previewSpent}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={{
                      color: '#DFEFEA',
                      fontSize: 13.5,
                      lineHeight: 21,
                      fontFamily: 'Inter_400Regular',
                    }}
                  >
                    {h.aiSection.previewInsight}
                  </Text>

                  <View style={{ gap: 8 }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        height: 7,
                        borderRadius: 4,
                        overflow: 'hidden',
                        gap: 3,
                      }}
                    >
                      {h.aiSection.previewCats.map((cat, idx) => (
                        <View
                          key={cat.label}
                          style={{
                            flex: cat.pct,
                            backgroundColor: ['#3FD49F', '#5CE1E6', '#A78BFA'][idx % 3],
                            borderRadius: 4,
                          }}
                        />
                      ))}
                    </View>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                      {h.aiSection.previewCats.map((cat, idx) => (
                        <View
                          key={cat.label}
                          style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}
                        >
                          <View
                            style={{
                              width: 7,
                              height: 7,
                              borderRadius: 3.5,
                              backgroundColor: ['#3FD49F', '#5CE1E6', '#A78BFA'][idx % 3],
                            }}
                          />
                          <Text style={{ color: '#B8D4CB', fontSize: 11.5, fontFamily: 'Inter_500Medium' }}>
                            {cat.label}
                          </Text>
                          <Text style={{ color: '#7FA096', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                            {cat.pct}%
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>

                <Pressable
                  onPress={() => setAiOpen(true)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingHorizontal: 14,
                    paddingVertical: 11,
                    borderRadius: 14,
                    backgroundColor: 'rgba(63, 212, 159, 0.14)',
                    borderWidth: 1,
                    borderColor: 'rgba(63, 212, 159, 0.30)',
                  }}
                >
                  <Text style={{ color: '#7EE7C2', fontSize: 13, fontFamily: 'Inter_600SemiBold' }}>
                    {h.aiSection.previewChatLink}
                  </Text>
                  <Text style={{ color: '#7EE7C2', fontSize: 14, fontFamily: 'Inter_700Bold' }}>→</Text>
                </Pressable>
              </View>
            </View>

            {/* Правая колонка: 4 карточки возможностей и архитектуры Flex AI */}
            <View
              style={{
                flex: isDesktop ? 7 : undefined,
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              {h.aiSection.cards.map((card) => (
                <SiteCard
                  key={card.tag}
                  style={{
                    flexGrow: 1,
                    flexBasis: isMobile ? '100%' : '46%',
                    minWidth: isMobile ? 0 : 240,
                    padding: 18,
                    gap: 8,
                  }}
                >
                  <Text
                    style={{
                      color: '#3FD49F',
                      fontSize: 10.5,
                      letterSpacing: 0.9,
                      fontFamily: 'Inter_700Bold',
                    }}
                  >
                    {card.tag}
                  </Text>
                  <Text
                    style={{
                      color: '#EEF8F4',
                      fontSize: 15.5,
                      fontFamily: 'Inter_600SemiBold',
                      letterSpacing: -0.3,
                    }}
                  >
                    {card.title}
                  </Text>
                  <Text
                    style={{
                      color: '#9AB4AC',
                      fontSize: 13,
                      lineHeight: 20,
                      fontFamily: 'Inter_400Regular',
                    }}
                  >
                    {card.desc}
                  </Text>
                </SiteCard>
              ))}
            </View>
          </View>
        </View>

        {/* FAQ ACCORDION */}
        <View
          style={{
            width: '100%',
            maxWidth: 1180,
            alignSelf: 'center',
            paddingHorizontal: isMobile ? 16 : 32,
            paddingTop: 60,
            gap: 20,
          }}
        >
          <View
            style={{
              flexDirection: isMobile ? 'column' : 'row',
              flexWrap: isMobile ? 'nowrap' : 'wrap',
              alignItems: isMobile ? 'flex-start' : 'flex-end',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <View style={{ flexShrink: 1, minWidth: 0, maxWidth: '100%' }}>
              <Text
                style={{
                  color: '#3FD49F',
                  fontSize: 12,
                  letterSpacing: 1.1,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {h.faqEyebrow}
              </Text>
              <Text
                style={{
                  color: '#EEF8F4',
                  fontSize: isMobile ? 24 : 32,
                  fontFamily: 'Inter_700Bold',
                  marginTop: 4,
                  letterSpacing: isMobile ? -1.0 : -1.4,
                }}
              >
                {h.faqTitle}
              </Text>
            </View>

            <MagneticButton
              label={h.faqAskAi}
              onPress={() => setAiOpen(true)}
              variant="subtle"
              size="md"
            />
          </View>

          <View style={{ gap: 12 }}>
            {h.faqs.map((item, idx) => {
              const isOpen = openFaqs.includes(idx);
              return (
                <View
                  key={item.q}
                  style={
                    {
                      borderRadius: 18,
                      overflow: 'hidden',
                      backgroundColor: '#10211C',
                      backgroundImage: 'linear-gradient(160deg, #132620 0%, #0C1A16 100%)',
                      borderWidth: 1,
                      borderColor: isOpen
                        ? 'rgba(70, 207, 160, 0.38)'
                        : 'rgba(140, 209, 173, 0.14)',
                      boxShadow: isOpen
                        ? '0 22px 44px -18px rgba(36, 140, 102, 0.28), inset 0 1px 0 rgba(140,209,173,0.22)'
                        : '0 16px 34px -18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.08)',
                    } as ViewStyle
                  }
                >
                  <Pressable
                    onPress={() => toggleFaq(idx)}
                    style={{
                      paddingHorizontal: 20,
                      paddingVertical: 17,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1, minWidth: 0 }}>
                      <Text
                        style={{
                          width: 24,
                          fontSize: 12,
                          fontFamily: 'Inter_700Bold',
                          color: isOpen ? '#3FD49F' : '#5F7C73',
                        }}
                      >
                        {`0${idx + 1}`}
                      </Text>
                      <Text
                        style={{
                          flex: 1,
                          minWidth: 0,
                          color: '#EEF8F4',
                          fontSize: 14.5,
                          lineHeight: 20,
                          fontFamily: 'Inter_600SemiBold',
                        }}
                      >
                        {item.q}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 14,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: isOpen
                          ? 'rgba(63, 212, 159, 0.20)'
                          : 'rgba(255, 255, 255, 0.06)',
                      }}
                    >
                      <Text
                        style={{
                          color: isOpen ? '#7EE7C2' : '#9AB4AC',
                          fontSize: 10,
                          transform: [{ rotate: isOpen ? '180deg' : '0deg' }],
                        }}
                      >
                        ▼
                      </Text>
                    </View>
                  </Pressable>

                  {isOpen ? (
                    <View
                      style={{
                        paddingHorizontal: 20,
                        paddingLeft: isMobile ? 20 : 58,
                        paddingBottom: 18,
                        paddingTop: 14,
                        borderTopWidth: 1,
                        borderTopColor: 'rgba(255, 255, 255, 0.06)',
                      }}
                    >
                      <Text
                        style={{
                          color: '#9AB4AC',
                          fontSize: 14,
                          lineHeight: 22,
                          fontFamily: 'Inter_400Regular',
                        }}
                      >
                        {item.a}
                      </Text>
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>
      </View>
    </SiteShell>
  );
}
