'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

const spaceTypes = ['입주·이사', '거주 공간', '사무실·상업 공간', '건축·준공', '정기 관리', '기타'];

const fieldClass =
  'w-full h-12 rounded-md border border-border bg-white px-4 text-base text-text-dark placeholder:text-text-muted/60 transition-colors focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10';

// 로컬 기준 오늘 날짜를 YYYY-MM-DD 형식으로 돌려준다 (date 입력칸 기본값용)
function todayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-text-dark mb-2">
        {label}
        {required && <span className="ml-1 text-navy">*</span>}
      </span>
      {children}
    </label>
  );
}

// 바깥 카드(배경·여백)는 이 폼을 쓰는 섹션에서 정한다.
export default function InquiryForm() {
  const [agreed, setAgreed] = useState(false);
  const [demoNotice, setDemoNotice] = useState(false);

  // 데모 사이트: 입력값을 어디에도 보내거나 저장하지 않는다. 제출하면 안내만 보여준다.
  // 실제 운영 시에는 여기서 서버(API)로 전송하도록 바꾼다.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDemoNotice(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
        <Field label="이름" required>
          <input name="name" required placeholder="홍길동" className={fieldClass} />
        </Field>
        <Field label="연락처" required>
          <input name="phone" type="tel" required placeholder="010-0000-0000" className={fieldClass} />
        </Field>
        <Field label="공간 유형" required>
          <select name="spaceType" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              선택해 주세요
            </option>
            {spaceTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label="면적 (평)">
          <input name="size" placeholder="예: 32평" className={fieldClass} />
        </Field>
        <Field label="지역">
          <input name="region" placeholder="예: 서울 강남구" className={fieldClass} />
        </Field>
        <Field label="희망 일정">
          <input type="date" name="date" defaultValue={todayIso()} className={fieldClass} />
        </Field>
      </div>

      <Field label="문의 내용">
        <textarea
          name="memo"
          rows={4}
          placeholder="오염이 심한 곳이나 꼭 챙겨야 할 부분을 적어 주세요."
          className={`${fieldClass} h-auto py-3 resize-none`}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-text-muted cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          required
          className="mt-0.5 w-5 h-5 shrink-0 accent-navy"
        />
        <span className="break-keep">견적 답변을 위해 이름, 연락처, 지역 정보를 수집·이용하는 데 동의합니다. (필수)</span>
      </label>

      <div>
        <button
          type="submit"
          disabled={!agreed}
          className="w-full h-14 bg-navy text-white rounded-md text-lg font-bold hover:bg-navy/90 transition-colors disabled:bg-navy/40 disabled:cursor-not-allowed"
        >
          견적 문의하기
        </button>
        {demoNotice ? (
          <p role="status" className="mt-4 rounded-md bg-sky px-4 py-3 text-center text-sm text-text-dark break-keep">
            데모 사이트라 문의가 실제로 접수되지 않아요. 입력한 내용은 어디에도 전송되거나 저장되지 않습니다.
          </p>
        ) : (
          <p className="mt-3 text-center text-sm text-text-muted break-keep">
            데모 사이트로, 문의는 실제로 접수되지 않습니다.
          </p>
        )}
      </div>
    </form>
  );
}
