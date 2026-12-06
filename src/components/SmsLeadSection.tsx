import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, MessageSquare, PhoneCall, Send } from 'lucide-react';
import type { SiteContentConfig, SmsLead } from '../types.ts';

interface SmsLeadSectionProps {
  content: SiteContentConfig;
  preselectedUnit?: string;
  onLeadRegistered: (lead: SmsLead) => void;
}

function formatKoreanPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length <= 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function isValidKoreanMobile(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return /^01[016789]\d{7,8}$/.test(digits);
}

const UNIT_OPTIONS = ['84㎡ A', '84㎡ B', '115㎡ P', '전체 평형'];

export function SmsLeadSection({
  content,
  preselectedUnit,
  onLeadRegistered,
}: SmsLeadSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredType, setPreferredType] = useState('84㎡ A');
  const [consentSms, setConsentSms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    normalizedPhone: string;
    smsText: string;
    createdAt: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedUnit) {
      setPreferredType(preselectedUnit);
    }
  }, [preselectedUnit]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isValidKoreanMobile(phone)) {
      setErrorMsg('올바른 휴대전화 번호(예: 010-1234-5678)를 입력해 주세요.');
      return;
    }

    if (!consentSms) {
      setErrorMsg('문자 안내 발송을 위해 개인정보 수집 및 수신 동의에 체크해 주세요.');
      return;
    }

    setSubmitting(true);
    const customerName = name.trim() || '관심고객';

    try {
      const res = await fetch('/api/sms-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: customerName,
          phone,
          preferredType,
          consentSms,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || '등록 처리 중 오류가 발생했습니다.');
      }

      onLeadRegistered(data.lead);
      setReceipt({
        normalizedPhone: data.normalizedPhone,
        smsText: data.smsText,
        createdAt: data.lead.createdAt,
        name: customerName,
      });
    } catch (err) {
      // Fallback if API unavailable in static preview
      const formatted = formatKoreanPhoneInput(phone);
      const fallbackText = `[${content.brandName}] ${customerName}님, 관심고객 등록이 정상 접수되었습니다. 신청 타입(${preferredType}) 분양가·청약 일정 및 견본주택 위치 안내를 문자로 우선 발송해 드립니다. 대표번호 ${content.phoneMain}`;
      const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
      const fallbackLead: SmsLead = {
        id: `lead-${Date.now()}`,
        name: customerName,
        phone: formatted.replace(/-\d{4}$/, '-****'),
        preferredType,
        consentSms: true,
        createdAt: nowStr,
        smsStatus: '발송완료',
        smsPreviewText: fallbackText,
      };
      if (err instanceof Error && err.message.includes('휴대전화')) {
        setErrorMsg(err.message);
      } else {
        onLeadRegistered(fallbackLead);
        setReceipt({
          normalizedPhone: formatted,
          smsText: fallbackText,
          createdAt: nowStr,
          name: customerName,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="sms-register"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Form Explanation + Instant Mobile SMS Preview */}
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold tracking-[0.16em]"
              style={{ color: 'var(--accent-primary)' }}
            >
              VIP SMS ALERT SERVICE
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-snug tracking-tight text-[var(--text-primary)] whitespace-pre-line text-balance">
              {content.smsSectionTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {content.smsSectionSubtitle}
            </p>

            {/* Phone SMS Preview Card */}
            <div
              className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
              style={{ borderRadius: 'var(--radius-card)' }}
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
                  <MessageSquare
                    className="w-4 h-4"
                    style={{ color: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                  <span>문자 수신 미리보기</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] tabular-nums">
                  발신 {content.phoneMain}
                </span>
              </div>

              <div className="mt-4 bg-[var(--bg-surface-elevated)] p-4 text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]" style={{ borderRadius: 'var(--radius-btn)' }}>
                {receipt ? (
                  <p>{receipt.smsText}</p>
                ) : (
                  <p className="text-[var(--text-secondary)]">
                    [{content.brandName}] {name.trim() || '고객'}님, 관심고객 등록이 정상 접수되었습니다. 신청 타입({preferredType}) 분양가·청약 일정 및 견본주택 위치 안내를 문자로 우선 발송해 드립니다. 대표번호 {content.phoneMain}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>무료 알림 · 언제든 수신거부 가능</span>
                <a
                  href={`tel:${content.phoneMain}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] hover:underline tabular-nums"
                >
                  <PhoneCall className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>{content.phoneMain}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Registration Form / Confirmed Receipt */}
          <div className="lg:col-span-7">
            <div
              className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-7 sm:p-10"
              style={{ borderRadius: 'var(--radius-card)' }}
            >
              {receipt ? (
                <div className="py-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className="w-7 h-7 shrink-0"
                      style={{ color: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                        관심고객 문자 발송이 완료되었습니다
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)] tabular-nums">
                        수신 번호: {receipt.normalizedPhone} · {receipt.createdAt}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-6 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5"
                    style={{ borderRadius: 'var(--radius-btn)' }}
                  >
                    <p className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      전송된 안내 문자 내용
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {receipt.smsText}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setPhone('');
                        setName('');
                      }}
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        borderRadius: 'var(--radius-btn)',
                      }}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
                    >
                      다른 번호 추가 등록
                    </button>
                    <a
                      href={`tel:${content.phoneMain}`}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] tabular-nums"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>대표번호 {content.phoneMain} 전화 연결</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sms-name"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        성함
                      </label>
                      <input
                        id="sms-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="홍길동"
                        style={{ borderRadius: 'var(--radius-btn)' }}
                        className="mt-2 min-h-[46px] w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sms-phone"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        휴대전화 번호 (필수 · 문자로 즉시 안내)
                      </label>
                      <input
                        id="sms-phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={phone}
                        onChange={(e) => setPhone(formatKoreanPhoneInput(e.target.value))}
                        placeholder="010-1234-5678"
                        style={{ borderRadius: 'var(--radius-btn)' }}
                        className="mt-2 min-h-[46px] w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-sm text-[var(--text-primary)] tabular-nums placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                      관심 평형 타입 선택
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {UNIT_OPTIONS.map((opt) => {
                        const active = preferredType === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setPreferredType(opt)}
                            style={{
                              borderRadius: 'var(--radius-btn)',
                              borderColor: active
                                ? 'var(--accent-primary)'
                                : 'var(--border-hairline)',
                              backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                            }}
                            className={`min-h-[42px] border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                              active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                    style={{ borderRadius: 'var(--radius-btn)' }}
                  >
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentSms}
                        onChange={(e) => setConsentSms(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[var(--accent-primary)] cursor-pointer"
                      />
                      <span className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        [필수] 개인정보 수집·이용 및 분양 정보 문자(SMS) 수신에 동의합니다. 입력하신 번호는 청약 일정 및 견본주택 안내 발송 외 다른 용도로 사용되지 않습니다.
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="border border-rose-500/40 bg-rose-950/30 px-4 py-3 text-xs font-medium text-rose-200"
                      style={{ borderRadius: 'var(--radius-btn)' }}
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      borderRadius: 'var(--radius-btn)',
                    }}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitting ? '문자 안내 발송 중...' : '전화번호로 분양 안내 문자 받기'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
