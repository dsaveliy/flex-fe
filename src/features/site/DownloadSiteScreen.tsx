import { Text, View, type ViewStyle } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { useSession } from '@/auth';
import { palette } from '@/theme';
import { FlexCardBrand, FlexWordmark, useWebViewport } from '@/ui';

import { MagneticButton } from './MagneticButton';
import { type SiteCopy, useSiteCopy } from './siteI18n';
import { SiteShell } from './SiteShell';
import { getBankEntryUrl } from './webOrigin';

type MockupCopy = SiteCopy['download']['mockups'];

/** Полноразмерный макет iPhone (304×624, пропорция 19.5:9) */
function IphoneMockup({ m }: { m: MockupCopy }) {
  return (
    <View style={{ position: 'relative', alignItems: 'center' }}>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: -3,
          top: 118,
          width: 3,
          height: 36,
          borderTopLeftRadius: 2,
          borderBottomLeftRadius: 2,
          backgroundColor: 'rgba(140, 209, 173, 0.35)',
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: -3,
          top: 164,
          width: 3,
          height: 36,
          borderTopLeftRadius: 2,
          borderBottomLeftRadius: 2,
          backgroundColor: 'rgba(140, 209, 173, 0.35)',
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          right: -3,
          top: 146,
          width: 3,
          height: 54,
          borderTopRightRadius: 2,
          borderBottomRightRadius: 2,
          backgroundColor: 'rgba(140, 209, 173, 0.35)',
        }}
      />

      <View
        {...({ dataSet: { flex: 'vol-interactive' } } as object)}
        style={
          {
            width: 304,
            height: 624,
            borderRadius: 48,
            padding: 11,
            backgroundColor: '#0A1612',
            backgroundImage: 'linear-gradient(160deg, #254037 0%, #0D1B16 50%, #0A1411 100%)',
            borderWidth: 1.5,
            borderColor: 'rgba(140, 209, 173, 0.30)',
            boxShadow:
              '0 38px 78px -20px rgba(0, 0, 0, 0.88), 0 0 56px -18px rgba(63, 212, 159, 0.30), inset 0 1px 1px rgba(255, 255, 255, 0.28)',
          } as unknown as ViewStyle
        }
      >
        <View
          style={
            {
              flex: 1,
              borderRadius: 38,
              paddingHorizontal: 16,
              paddingTop: 12,
              paddingBottom: 10,
              justifyContent: 'space-between',
              overflow: 'hidden',
              backgroundColor: '#08130F',
              backgroundImage:
                'radial-gradient(circle at 18% 12%, rgba(70, 207, 160, 0.22), transparent 46%), radial-gradient(circle at 90% 45%, rgba(111, 168, 240, 0.16), transparent 46%), linear-gradient(175deg, #0E221C 0%, #08130F 55%, #0B1921 100%)',
            } as unknown as ViewStyle
          }
        >
          <View style={{ gap: 12 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 4,
              }}
            >
              <Text style={{ color: '#EEF8F4', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                9:41
              </Text>
              <View
                style={{
                  width: 86,
                  height: 22,
                  borderRadius: 999,
                  backgroundColor: '#030806',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingRight: 8,
                }}
              >
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#1E4638' }} />
              </View>
              <Text style={{ color: '#CFE3DC', fontSize: 10, fontFamily: 'Inter_600SemiBold' }}>
                5G · 98%
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 2 }}>
              <View>
                <Text style={{ color: '#8FA9A0', fontSize: 10.5, fontFamily: 'Inter_500Medium' }}>
                  {m.greeting}
                </Text>
                <Text style={{ color: '#EEF8F4', fontSize: 20, fontFamily: 'Inter_700Bold', letterSpacing: -0.4 }}>
                  {m.userName}
                </Text>
              </View>
              <View style={{ position: 'relative' }}>
                <View
                  style={
                    {
                      width: 34,
                      height: 34,
                      borderRadius: 17,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundImage: 'linear-gradient(135deg, #39C693 0%, #1C6E52 100%)',
                    } as unknown as ViewStyle
                  }
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 11, fontFamily: 'Inter_700Bold' }}>СД</Text>
                </View>
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: 9,
                    height: 9,
                    borderRadius: 5,
                    backgroundColor: '#3FD49F',
                    borderWidth: 1.5,
                    borderColor: '#0D201A',
                  }}
                />
              </View>
            </View>

            <View style={{ gap: 6 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#8FA9A0', fontSize: 10, fontFamily: 'Inter_500Medium' }}>
                  {m.totalBalance}
                </Text>
                <View
                  style={{
                    paddingHorizontal: 7,
                    paddingVertical: 2,
                    borderRadius: 999,
                    backgroundColor: 'rgba(63, 212, 159, 0.16)',
                  }}
                >
                  <Text style={{ color: '#7EE7C2', fontSize: 9.5, fontFamily: 'Inter_600SemiBold' }}>
                    +4.2%
                  </Text>
                </View>
              </View>

              <Text style={{ color: '#EEF8F4', fontSize: 27, fontFamily: 'Inter_700Bold', letterSpacing: -0.8 }}>
                24 680<Text style={{ fontSize: 16, color: '#7EE7C2' }}>.40</Text>{' '}
                <Text style={{ fontSize: 12, color: '#8FA9A0', fontFamily: 'Inter_500Medium' }}>BYN</Text>
              </Text>

              <View
                style={{
                  borderRadius: 16,
                  paddingHorizontal: 8,
                  paddingTop: 10,
                  paddingBottom: 6,
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderWidth: 1,
                  borderColor: 'rgba(140, 209, 173, 0.14)',
                }}
              >
                <Svg width="100%" height={68} viewBox="0 0 240 68" {...({ 'aria-hidden': true } as object)}>
                  <Defs>
                    <LinearGradient id="iosChartFill" x1="0" y1="0" x2="0" y2="1">
                      <Stop offset="0%" stopColor="#3FD49F" stopOpacity={0.34} />
                      <Stop offset="100%" stopColor="#3FD49F" stopOpacity={0} />
                    </LinearGradient>
                  </Defs>
                  <Path
                    d="M4 58 C 34 54, 52 38, 86 41 C 122 44, 144 20, 180 24 C 206 26, 222 10, 236 8 L 236 68 L 4 68 Z"
                    fill="url(#iosChartFill)"
                  />
                  <Path
                    d="M4 58 C 34 54, 52 38, 86 41 C 122 44, 144 20, 180 24 C 206 26, 222 10, 236 8"
                    fill="none"
                    stroke="#3FD49F"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                  />
                  <Circle cx={236} cy={8} r={3.5} fill="#7EE7C2" />
                </Svg>
              </View>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 2 }}>
              {[
                ['↗', m.quickActions[0]],
                ['＋', m.quickActions[1]],
                ['⇄', m.quickActions[2]],
                ['✦', m.quickActions[3]],
              ].map(([ic, lbl]) => (
                <View key={lbl} style={{ alignItems: 'center', gap: 4 }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      borderWidth: 1,
                      borderColor: 'rgba(140, 209, 173, 0.22)',
                    }}
                  >
                    <Text style={{ color: '#7EE7C2', fontSize: 15, fontFamily: 'Inter_700Bold' }}>{ic}</Text>
                  </View>
                  <Text style={{ color: '#9AB4AC', fontSize: 9.5, fontFamily: 'Inter_500Medium' }}>{lbl}</Text>
                </View>
              ))}
            </View>

            <View
              style={
                {
                  borderRadius: 16,
                  padding: 13,
                  gap: 12,
                  backgroundImage: `linear-gradient(135deg, ${palette.cardMintA} 0%, ${palette.cardMintB} 100%)`,
                  borderWidth: 1,
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                } as unknown as ViewStyle
              }
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <FlexCardBrand productName="Flex Mint" size={16} color="#141F29" />
                <Text style={{ color: '#141F29', opacity: 0.72, fontSize: 10.5, fontFamily: 'Inter_600SemiBold' }}>
                  •• 7421
                </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <Text style={{ color: '#141F29', fontSize: 15.5, fontFamily: 'Inter_700Bold' }}>
                  14 820.50 BYN
                </Text>
                <Text style={{ color: '#141F29', opacity: 0.65, fontSize: 9.5, fontFamily: 'Inter_600SemiBold' }}>
                  Face ID ✓
                </Text>
              </View>
            </View>

            <View
              style={{
                borderRadius: 15,
                paddingHorizontal: 11,
                paddingVertical: 9,
                gap: 7,
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.07)',
              }}
            >
              {[
                ['☕ Surf Coffee', '-12.50 BYN', false],
                [m.chatTransfer, '+180.00 BYN', true],
              ].map(([name, val, pos]) => (
                <View
                  key={String(name)}
                  style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Text style={{ color: '#DCECE6', fontSize: 10.5, fontFamily: 'Inter_500Medium' }}>
                    {name}
                  </Text>
                  <Text
                    style={{
                      color: pos ? '#46CFA0' : '#EEF8F4',
                      fontSize: 10.5,
                      fontFamily: 'Inter_700Bold',
                    }}
                  >
                    {val}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <View
              style={{
                borderRadius: 999,
                padding: 4,
                flexDirection: 'row',
                backgroundColor: 'rgba(18, 38, 31, 0.92)',
                borderWidth: 1,
                borderColor: 'rgba(140, 209, 173, 0.22)',
              }}
            >
              {[
                [m.tabs[0], true],
                [m.tabs[1], false],
                [m.tabs[2], false],
              ].map(([lbl, active]) => (
                <View
                  key={String(lbl)}
                  style={{
                    flex: 1,
                    paddingVertical: 6,
                    borderRadius: 999,
                    alignItems: 'center',
                    backgroundColor: active ? 'rgba(63, 212, 159, 0.22)' : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      color: active ? '#7EE7C2' : '#7E9990',
                      fontSize: 10,
                      fontFamily: active ? 'Inter_700Bold' : 'Inter_500Medium',
                    }}
                  >
                    {lbl}
                  </Text>
                </View>
              ))}
            </View>
            <View
              style={{
                width: 96,
                height: 4,
                borderRadius: 999,
                backgroundColor: 'rgba(255, 255, 255, 0.26)',
                alignSelf: 'center',
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

/** Полноразмерный макет Android-смартфона (304×624, пропорция 20:9) */
function AndroidMockup({ m }: { m: MockupCopy }) {
  return (
    <View style={{ position: 'relative', alignItems: 'center' }}>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          right: -3,
          top: 120,
          width: 3,
          height: 52,
          borderTopRightRadius: 2,
          borderBottomRightRadius: 2,
          backgroundColor: 'rgba(111, 168, 240, 0.35)',
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          right: -3,
          top: 186,
          width: 3,
          height: 30,
          borderTopRightRadius: 2,
          borderBottomRightRadius: 2,
          backgroundColor: 'rgba(111, 168, 240, 0.35)',
        }}
      />

      <View
        {...({ dataSet: { flex: 'vol-interactive' } } as object)}
        style={
          {
            width: 304,
            height: 624,
            borderRadius: 38,
            padding: 10,
            backgroundColor: '#0E1715',
            backgroundImage: 'linear-gradient(155deg, #2A3640 0%, #0E161B 55%, #091114 100%)',
            borderWidth: 1.5,
            borderColor: 'rgba(111, 168, 240, 0.30)',
            boxShadow:
              '0 38px 78px -20px rgba(0, 0, 0, 0.88), 0 0 56px -18px rgba(111, 168, 240, 0.26), inset 0 1px 1px rgba(255, 255, 255, 0.22)',
          } as unknown as ViewStyle
        }
      >
        <View
          style={
            {
              flex: 1,
              borderRadius: 30,
              paddingHorizontal: 15,
              paddingTop: 10,
              paddingBottom: 10,
              justifyContent: 'space-between',
              overflow: 'hidden',
              backgroundColor: '#091114',
              backgroundImage:
                'radial-gradient(circle at 82% 16%, rgba(176, 160, 240, 0.16), transparent 46%), radial-gradient(circle at 16% 78%, rgba(63, 212, 159, 0.16), transparent 48%), linear-gradient(170deg, #111F24 0%, #091210 100%)',
            } as unknown as ViewStyle
          }
        >
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 }}>
              <Text style={{ color: '#EEF8F4', fontSize: 10.5, fontFamily: 'Inter_600SemiBold' }}>
                18:24
              </Text>
              <View
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 6,
                  backgroundColor: '#040808',
                  borderWidth: 1,
                  borderColor: 'rgba(255, 255, 255, 0.14)',
                }}
              />
              <Text style={{ color: '#CFE3DC', fontSize: 10, fontFamily: 'Inter_600SemiBold' }}>
                LTE · 94%
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <FlexWordmark size={22} color="#EEF8F4" suffix="crypto" suffixColor="#7EE7C2" />
              <View
                style={{
                  paddingHorizontal: 8,
                  paddingVertical: 3,
                  borderRadius: 999,
                  backgroundColor: 'rgba(176, 160, 240, 0.18)',
                }}
              >
                <Text style={{ color: '#C7B8F0', fontSize: 9.5, fontFamily: 'Inter_700Bold' }}>
                  PRO · KYC ✓
                </Text>
              </View>
            </View>

            <View
              style={{
                borderRadius: 18,
                padding: 13,
                gap: 9,
                backgroundColor: 'rgba(255, 255, 255, 0.045)',
                borderWidth: 1,
                borderColor: 'rgba(140, 209, 173, 0.16)',
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: '#8FA9A0', fontSize: 10, fontFamily: 'Inter_500Medium' }}>
                  {m.cryptoPortfolio}
                </Text>
                <Text style={{ color: '#46CFA0', fontSize: 10.5, fontFamily: 'Inter_700Bold' }}>
                  +18.4%
                </Text>
              </View>
              <Text style={{ color: '#EEF8F4', fontSize: 22, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 }}>
                $6 420<Text style={{ fontSize: 14, color: '#8FA9A0' }}>.80</Text>
              </Text>
              <View style={{ height: 6, borderRadius: 999, overflow: 'hidden', flexDirection: 'row', gap: 2 }}>
                <View style={{ flex: 55, backgroundColor: '#F2D966' }} />
                <View style={{ flex: 26, backgroundColor: '#66A6F2' }} />
                <View style={{ flex: 19, backgroundColor: '#46CFA0' }} />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: '#9AB4AC', fontSize: 9.5 }}>BTC 55%</Text>
                <Text style={{ color: '#9AB4AC', fontSize: 9.5 }}>ETH 26%</Text>
                <Text style={{ color: '#9AB4AC', fontSize: 9.5 }}>USDT 19%</Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 9 }}>
              <View
                style={{
                  flex: 1,
                  borderRadius: 16,
                  padding: 11,
                  gap: 4,
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderWidth: 1,
                  borderColor: 'rgba(255, 255, 255, 0.07)',
                }}
              >
                <Text style={{ color: '#8FA9A0', fontSize: 9.5 }}>Fear &amp; Greed</Text>
                <Text style={{ color: '#46CFA0', fontSize: 19, fontFamily: 'Inter_700Bold' }}>68</Text>
                <Text style={{ color: '#7EE7C2', fontSize: 9.5, fontFamily: 'Inter_600SemiBold' }}>
                  {m.greed}
                </Text>
              </View>
              <View
                style={{
                  flex: 1,
                  borderRadius: 16,
                  padding: 11,
                  gap: 4,
                  backgroundColor: 'rgba(176, 160, 240, 0.08)',
                  borderWidth: 1,
                  borderColor: 'rgba(176, 160, 240, 0.22)',
                }}
              >
                <Text style={{ color: '#BEB9D6', fontSize: 9.5 }}>Flex Earn</Text>
                <Text style={{ color: '#D2C4FF', fontSize: 19, fontFamily: 'Inter_700Bold' }}>8.5%</Text>
                <Text style={{ color: '#BEB9D6', fontSize: 9.5, fontFamily: 'Inter_600SemiBold' }}>
                  APY · USDT
                </Text>
              </View>
            </View>

            <View
              style={{
                borderRadius: 16,
                paddingHorizontal: 12,
                paddingVertical: 9,
                gap: 8,
                backgroundColor: 'rgba(255, 255, 255, 0.035)',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.07)',
              }}
            >
              {[
                ['Bitcoin · BTC', '$94 280', '+3.4%'],
                ['Ethereum · ETH', '$3 410', '+1.9%'],
              ].map(([coin, price, chg]) => (
                <View
                  key={coin}
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <Text style={{ color: '#EEF8F4', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                    {coin}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                    <Text style={{ color: '#CFE3DC', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                      {price}
                    </Text>
                    <Text style={{ color: '#46CFA0', fontSize: 10, fontFamily: 'Inter_700Bold' }}>
                      {chg}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            <View
              style={
                {
                  borderRadius: 16,
                  padding: 12,
                  gap: 4,
                  backgroundImage:
                    'linear-gradient(135deg, rgba(36, 140, 102, 0.28), rgba(47, 181, 176, 0.16))',
                  borderWidth: 1,
                  borderColor: 'rgba(63, 212, 159, 0.34)',
                } as unknown as ViewStyle
              }
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: '#7EE7C2', fontSize: 9.5, fontFamily: 'Inter_600SemiBold' }}>
                  FLEX CHAT
                </Text>
                <Text style={{ color: '#46CFA0', fontSize: 9.5, fontFamily: 'Inter_600SemiBold' }}>
                  {m.chatOnline}
                </Text>
              </View>
              <Text style={{ color: '#FFFFFF', fontSize: 16.5, fontFamily: 'Inter_700Bold' }}>
                +180.00 BYN
              </Text>
              <Text style={{ color: '#CFE3DC', fontSize: 10, fontFamily: 'Inter_400Regular' }}>
                {m.chatNote}
              </Text>
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <View
              style={{
                borderRadius: 16,
                paddingVertical: 7,
                paddingHorizontal: 8,
                flexDirection: 'row',
                backgroundColor: 'rgba(14, 28, 25, 0.92)',
                borderWidth: 1,
                borderColor: 'rgba(111, 168, 240, 0.18)',
              }}
            >
              {[
                [m.tabs[0], false],
                [m.tabs[1], true],
                [m.tabs[2], false],
              ].map(([lbl, active]) => (
                <View
                  key={String(lbl)}
                  style={{
                    flex: 1,
                    paddingVertical: 5,
                    borderRadius: 11,
                    alignItems: 'center',
                    backgroundColor: active ? 'rgba(63, 212, 159, 0.20)' : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      color: active ? '#7EE7C2' : '#7E9990',
                      fontSize: 10,
                      fontFamily: active ? 'Inter_700Bold' : 'Inter_500Medium',
                    }}
                  >
                    {lbl}
                  </Text>
                </View>
              ))}
            </View>
            <View
              style={{
                width: 82,
                height: 3.5,
                borderRadius: 999,
                backgroundColor: 'rgba(255, 255, 255, 0.24)',
                alignSelf: 'center',
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

/** Широкий макет окна браузера */
function DesktopBrowserMockup({ compact, m }: { compact: boolean; m: MockupCopy }) {
  return (
    <View
      style={
        {
          width: '100%',
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: '#0A1713',
          backgroundImage: 'linear-gradient(160deg, #132620 0%, #091410 100%)',
          borderWidth: 1,
          borderColor: 'rgba(140, 209, 173, 0.22)',
          boxShadow:
            '0 32px 68px -20px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        } as unknown as ViewStyle
      }
    >
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical: 11,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(4, 10, 8, 0.65)',
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(255, 255, 255, 0.07)',
        }}
      >
        <View style={{ flexDirection: 'row', gap: 7 }}>
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#EB6B70', opacity: 0.7 }} />
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#F7C948', opacity: 0.7 }} />
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#46CFA0', opacity: 0.7 }} />
        </View>
        <View
          style={{
            paddingHorizontal: 18,
            paddingVertical: 4,
            borderRadius: 999,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderWidth: 1,
            borderColor: 'rgba(140, 209, 173, 0.14)',
          }}
        >
          <Text style={{ color: '#9AB4AC', fontSize: 11, fontFamily: 'Inter_500Medium' }}>
            https://flexbank.online/home
          </Text>
        </View>
        <View style={{ width: 38 }} />
      </View>

      <View style={{ flexDirection: compact ? 'column' : 'row', padding: 18, gap: 16 }}>
        {!compact ? (
          <View
            style={{
              width: 170,
              borderRadius: 16,
              padding: 12,
              gap: 8,
              backgroundColor: 'rgba(6, 15, 12, 0.75)',
              borderWidth: 1,
              borderColor: 'rgba(140, 209, 173, 0.12)',
            }}
          >
            <View style={{ marginBottom: 6 }}>
              <FlexWordmark size={20} color="#EEF8F4" />
            </View>
            {[
              [m.tabs[0], true],
              [m.tabs[2], false],
              [m.tabs[1], false],
              [m.messagesTab, false],
            ].map(([lbl, active]) => (
              <View
                key={String(lbl)}
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 7,
                  borderRadius: 10,
                  backgroundColor: active ? '#248C66' : 'transparent',
                }}
              >
                <Text
                  style={{
                    color: active ? '#FFFFFF' : '#8FA9A0',
                    fontSize: 11.5,
                    fontFamily: active ? 'Inter_600SemiBold' : 'Inter_500Medium',
                  }}
                >
                  {lbl}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        <View style={{ flex: 1, flexDirection: compact ? 'column' : 'row', gap: 14 }}>
          <View
            style={{
              flex: 7,
              borderRadius: 18,
              padding: 18,
              justifyContent: 'space-between',
              gap: 14,
              backgroundColor: 'rgba(255, 255, 255, 0.035)',
              borderWidth: 1,
              borderColor: 'rgba(140, 209, 173, 0.14)',
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ color: '#8FA9A0', fontSize: 11, fontFamily: 'Inter_500Medium' }}>
                  {`${m.totalBalance} · BYN`}
                </Text>
                <Text style={{ color: '#EEF8F4', fontSize: 24, fontFamily: 'Inter_700Bold', marginTop: 2 }}>
                  24 680.40 BYN
                </Text>
              </View>
              <View
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 999,
                  backgroundColor: 'rgba(63, 212, 159, 0.14)',
                }}
              >
                <Text style={{ color: '#7EE7C2', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                  {m.monthDelta}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {m.quickActions.map((act) => (
                <View
                  key={act}
                  style={{
                    flex: 1,
                    minWidth: 74,
                    paddingVertical: 9,
                    borderRadius: 12,
                    alignItems: 'center',
                    backgroundColor: 'rgba(255, 255, 255, 0.045)',
                    borderWidth: 1,
                    borderColor: 'rgba(140, 209, 173, 0.14)',
                  }}
                >
                  <Text style={{ color: '#DCECE6', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                    {act}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View
            style={
              {
                flex: 5,
                borderRadius: 18,
                padding: 18,
                justifyContent: 'space-between',
                gap: 14,
                backgroundImage: 'linear-gradient(135deg, #27433B 0%, #14241F 52%, #1C3550 100%)',
                borderWidth: 1,
                borderColor: 'rgba(140, 209, 173, 0.28)',
              } as unknown as ViewStyle
            }
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <FlexCardBrand productName="Flex Obsidian" size={17} color="#FFFFFF" />
              <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                •• 9042
              </Text>
            </View>
            <View>
              <Text style={{ color: 'rgba(255,255,255,0.68)', fontSize: 10 }}>{m.available}</Text>
              <Text style={{ color: '#FFFFFF', fontSize: 18, fontFamily: 'Inter_700Bold', marginTop: 2 }}>
                14 820.50 BYN
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function InstallNotes({ items }: { items: Array<{ label: string; detail: string }> }) {
  return (
    <View style={{ gap: 16, paddingLeft: 2 }}>
      {items.map((item, idx) => (
        <View key={item.label} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 14 }}>
          <View style={{ alignItems: 'center', width: 22 }}>
            <View
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(63, 212, 159, 0.14)',
                borderWidth: 1,
                borderColor: 'rgba(63, 212, 159, 0.35)',
              }}
            >
              <Text style={{ color: '#7EE7C2', fontSize: 10.5, fontFamily: 'Inter_700Bold' }}>
                {idx + 1}
              </Text>
            </View>
            {idx < items.length - 1 ? (
              <View
                style={{
                  width: 1,
                  height: 24,
                  marginTop: 5,
                  backgroundColor: 'rgba(140, 209, 173, 0.18)',
                }}
              />
            ) : null}
          </View>

          <View style={{ flex: 1, minWidth: 0, gap: 3, paddingTop: 1 }}>
            <Text style={{ color: '#EEF8F4', fontSize: 14.5, fontFamily: 'Inter_600SemiBold' }}>
              {item.label}
            </Text>
            <Text
              style={{
                color: '#8FA9A0',
                fontSize: 13.5,
                lineHeight: 21,
                fontFamily: 'Inter_400Regular',
              }}
            >
              {item.detail}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export function DownloadSiteScreen() {
  const { status } = useSession();
  const signedIn = status === 'signedIn';
  const { isDesktop, isMobile } = useWebViewport();
  const { copy } = useSiteCopy();
  const d = copy.download;

  const bankEntryUrl = getBankEntryUrl(signedIn);
  const githubUrl = 'https://github.com/dsaveliy/flex-fe';

  return (
    <SiteShell>
      <View
        {...({ dataSet: { flex: 'page-enter' } } as object)}
        style={{
          width: '100%',
          maxWidth: 1120,
          alignSelf: 'center',
          paddingHorizontal: isMobile ? 16 : 32,
          paddingTop: isMobile ? 32 : 56,
          gap: isMobile ? 56 : 88,
        }}
      >
        <View style={{ alignItems: 'center', gap: 14, maxWidth: 680, width: '100%', alignSelf: 'center' }}>
          <View
            style={{
              paddingHorizontal: 14,
              paddingVertical: 5,
              borderRadius: 999,
              backgroundColor: 'rgba(63, 212, 159, 0.12)',
              borderWidth: 1,
              borderColor: 'rgba(63, 212, 159, 0.24)',
            }}
          >
            <Text style={{ color: '#7EE7C2', fontSize: 11.5, fontFamily: 'Inter_600SemiBold' }}>
              iOS · Android · Web &amp; PWA
            </Text>
          </View>

          <Text
            style={{
              color: '#EEF8F4',
              fontSize: isMobile ? 32 : 48,
              lineHeight: isMobile ? 38 : 54,
              letterSpacing: isMobile ? -1.4 : -2.2,
              textAlign: 'center',
              fontFamily: 'Inter_700Bold',
            }}
          >
            {d.title}
          </Text>

          <Text
            style={{
              color: '#9AB4AC',
              fontSize: 15.5,
              lineHeight: 24,
              textAlign: 'center',
              fontFamily: 'Inter_400Regular',
            }}
          >
            {d.subtitle}
          </Text>
        </View>

        {/* БЛОК 1: iOS */}
        <View
          style={{
            flexDirection: isDesktop ? 'row' : 'column',
            alignItems: 'center',
            gap: isDesktop ? 64 : 36,
          }}
        >
          <View style={{ flex: isDesktop ? 5 : undefined, alignItems: 'center' }}>
            <IphoneMockup m={d.mockups} />
          </View>

          <View style={{ flex: isDesktop ? 7 : undefined, gap: 24, width: '100%' }}>
            <View style={{ gap: 8 }}>
              <Text
                style={{
                  color: '#3FD49F',
                  fontSize: 12,
                  letterSpacing: 1.1,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {d.iosEyebrow}
              </Text>
              <Text
                style={{
                  color: '#EEF8F4',
                  fontSize: isMobile ? 26 : 36,
                  lineHeight: isMobile ? 32 : 42,
                  letterSpacing: isMobile ? -1.1 : -1.6,
                  fontFamily: 'Inter_700Bold',
                }}
              >
                {d.iosTitle}
              </Text>
              <Text
                style={{
                  color: '#9AB4AC',
                  fontSize: 15,
                  lineHeight: 23,
                  fontFamily: 'Inter_400Regular',
                }}
              >
                {d.iosDesc}
              </Text>
            </View>

            <InstallNotes items={d.iosSteps} />

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingTop: 4 }}>
              <MagneticButton label={d.iosCta} href={githubUrl} newTab variant="accent" size="md" />
            </View>
          </View>
        </View>

        <View style={{ height: 1, backgroundColor: 'rgba(140, 209, 173, 0.12)' }} />

        {/* БЛОК 2: Android */}
        <View
          style={{
            flexDirection: isDesktop ? 'row' : 'column-reverse',
            alignItems: 'center',
            gap: isDesktop ? 64 : 36,
          }}
        >
          <View style={{ flex: isDesktop ? 7 : undefined, gap: 24, width: '100%' }}>
            <View style={{ gap: 8 }}>
              <Text
                style={{
                  color: '#8AC0FF',
                  fontSize: 12,
                  letterSpacing: 1.1,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {d.androidEyebrow}
              </Text>
              <Text
                style={{
                  color: '#EEF8F4',
                  fontSize: isMobile ? 26 : 36,
                  lineHeight: isMobile ? 32 : 42,
                  letterSpacing: isMobile ? -1.1 : -1.6,
                  fontFamily: 'Inter_700Bold',
                }}
              >
                {d.androidTitle}
              </Text>
              <Text
                style={{
                  color: '#9AB4AC',
                  fontSize: 15,
                  lineHeight: 23,
                  fontFamily: 'Inter_400Regular',
                }}
              >
                {d.androidDesc}
              </Text>
            </View>

            <InstallNotes items={d.androidSteps} />

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingTop: 4 }}>
              <MagneticButton
                label={d.androidCta}
                href="https://github.com/dsaveliy/flex-fe/releases/latest/download/flex-android.apk"
                newTab
                variant="secondary"
                size="md"
              />
            </View>
          </View>

          <View style={{ flex: isDesktop ? 5 : undefined, alignItems: 'center' }}>
            <AndroidMockup m={d.mockups} />
          </View>
        </View>

        <View style={{ height: 1, backgroundColor: 'rgba(140, 209, 173, 0.12)' }} />

        {/* БЛОК 3: Web & PWA */}
        <View style={{ gap: 28 }}>
          <View
            style={{
              flexDirection: isMobile ? 'column' : 'row',
              flexWrap: isMobile ? 'nowrap' : 'wrap',
              alignItems: isMobile ? 'flex-start' : 'flex-end',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <View
              style={{
                gap: 8,
                maxWidth: isMobile ? '100%' : 620,
                width: isMobile ? '100%' : undefined,
                flexShrink: 1,
                minWidth: 0,
              }}
            >
              <Text
                style={{
                  color: '#3FD49F',
                  fontSize: 12,
                  letterSpacing: 1.1,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {d.webEyebrow}
              </Text>
              <Text
                style={{
                  color: '#EEF8F4',
                  fontSize: isMobile ? 26 : 36,
                  lineHeight: isMobile ? 32 : 42,
                  letterSpacing: isMobile ? -1.1 : -1.6,
                  fontFamily: 'Inter_700Bold',
                }}
              >
                {d.webTitle}
              </Text>
            </View>

            <MagneticButton label={d.webCta} href={bankEntryUrl} newTab variant="accent" size="lg" />
          </View>

          <DesktopBrowserMockup compact={isMobile} m={d.mockups} />

          <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 28, paddingTop: 4 }}>
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={{ color: '#EEF8F4', fontSize: 16, fontFamily: 'Inter_700Bold' }}>
                {d.webCol1Title}
              </Text>
              <Text
                style={{
                  color: '#9AB4AC',
                  fontSize: 13.5,
                  lineHeight: 21,
                  fontFamily: 'Inter_400Regular',
                }}
              >
                {d.webCol1Desc}
              </Text>
            </View>

            <View style={{ flex: 1, gap: 6 }}>
              <Text style={{ color: '#EEF8F4', fontSize: 16, fontFamily: 'Inter_700Bold' }}>
                {d.webCol2Title}
              </Text>
              <Text
                style={{
                  color: '#9AB4AC',
                  fontSize: 13.5,
                  lineHeight: 21,
                  fontFamily: 'Inter_400Regular',
                }}
              >
                {d.webCol2Desc}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </SiteShell>
  );
}
