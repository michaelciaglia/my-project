import React, { useMemo } from 'react'

// Korean vocabulary word bank
const koreanVocab = [
  { korean: '안녕하세요', romaja: 'Annyeonghaseyo', english: 'Hello (formal)' },
  { korean: '감사합니다', romaja: 'Gamsa-hamnida', english: 'Thank you (formal)' },
  { korean: '사랑', romaja: 'Sarang', english: 'Love' },
  { korean: '친구', romaja: 'Chingu', english: 'Friend' },
  { korean: '가족', romaja: 'Gajok', english: 'Family' },
  { korean: '학교', romaja: 'Hakgyo', english: 'School' },
  { korean: '일', romaja: 'Il', english: 'Work' },
  { korean: '음식', romaja: 'Eumsik', english: 'Food' },
  { korean: '물', romaja: 'Mul', english: 'Water' },
  { korean: '음료', romaja: 'Eumryo', english: 'Beverage' },
  { korean: '책', romaja: 'Chaek', english: 'Book' },
  { korean: '펜', romaja: 'Pen', english: 'Pen' },
  { korean: '노래', romaja: 'Norae', english: 'Song' },
  { korean: '춤', romaja: 'Chum', english: 'Dance' },
  { korean: '영화', romaja: 'Yeonghwa', english: 'Movie' },
  { korean: '여행', romaja: 'Yeohaeng', english: 'Travel' },
  { korean: '산', romaja: 'San', english: 'Mountain' },
  { korean: '바다', romaja: 'Bada', english: 'Sea' },
  { korean: '날씨', romaja: 'Nalsssi', english: 'Weather' },
  { korean: '해', romaja: 'Hae', english: 'Sun' },
  { korean: '달', romaja: 'Dal', english: 'Moon' },
  { korean: '별', romaja: 'Byeol', english: 'Star' },
  { korean: '나비', romaja: 'Nabi', english: 'Butterfly' },
  { korean: '꽃', romaja: 'Kkot', english: 'Flower' },
  { korean: '나무', romaja: 'Namu', english: 'Tree' },
  { korean: '집', romaja: 'Jip', english: 'House' },
  { korean: '문', romaja: 'Mun', english: 'Door' },
  { korean: '창문', romaja: 'Changmun', english: 'Window' },
  { korean: '의자', romaja: 'Uija', english: 'Chair' },
  { korean: '테이블', romaja: 'Teibeul', english: 'Table' },
  { korean: '침대', romaja: 'Chimde', english: 'Bed' },
  { korean: '옷', romaja: 'Ot', english: 'Clothes' },
  { korean: '신발', romaja: 'Sinbal', english: 'Shoes' },
  { korean: '모자', romaja: 'Moja', english: 'Hat' },
  { korean: '손', romaja: 'Son', english: 'Hand' },
  { korean: '발', romaja: 'Bal', english: 'Foot' },
  { korean: '눈', romaja: 'Nun', english: 'Eye' },
  { korean: '귀', romaja: 'Gwi', english: 'Ear' },
  { korean: '입', romaja: 'Ip', english: 'Mouth' },
  { korean: '코', romaja: 'Ko', english: 'Nose' },
  { korean: '색', romaja: 'Saek', english: 'Color' },
  { korean: '빨강', romaja: 'Ppalggang', english: 'Red' },
  { korean: '파랑', romaja: 'Parang', english: 'Blue' },
  { korean: '노랑', romaja: 'Norang', english: 'Yellow' },
  { korean: '초록', romaja: 'Chorok', english: 'Green' },
  { korean: '검정', romaja: 'Geomjeong', english: 'Black' },
  { korean: '하얀', romaja: 'Hayan', english: 'White' },
  { korean: '숫자', romaja: 'Sutja', english: 'Number' },
  { korean: '하나', romaja: 'Hana', english: 'One' },
  { korean: '둘', romaja: 'Dul', english: 'Two' },
  { korean: '셋', romaja: 'Set', english: 'Three' },
  { korean: '넷', romaja: 'Net', english: 'Four' },
  { korean: '다섯', romaja: 'Daseot', english: 'Five' },
  { korean: '여섯', romaja: 'Yeoseot', english: 'Six' },
  { korean: '일곱', romaja: 'Ilgop', english: 'Seven' },
  { korean: '여덟', romaja: 'Yeodeol', english: 'Eight' },
  { korean: '아홉', romaja: 'Ahop', english: 'Nine' },
  { korean: '열', romaja: 'Yeol', english: 'Ten' },
]

export const LanguageLearningSection: React.FC = () => {
  // Get 10 words based on today's date
  const dailyVocab = useMemo(() => {
    const today = new Date()
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000)
    
    // Use day of year as a seed to shuffle and select 10 words
    const shuffled = [...koreanVocab]
    const seed = dayOfYear % shuffled.length
    
    const result = []
    for (let i = 0; i < 10; i++) {
      result.push(shuffled[(seed + i) % shuffled.length])
    }
    return result
  }, [])

  return (
    <section className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-charcoal-900 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-700 dark:text-gold-400 mb-4">
            Daily Korean Vocab
          </h2>
          <p className="text-lg text-charcoal-600 dark:text-charcoal-300">
            Learn 10 new Korean words every day
          </p>
        </div>

        {/* Vocab Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {dailyVocab.map((word, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-navy-50 to-navy-100 dark:from-navy-800 dark:to-navy-900 p-6 rounded-xl border-l-4 border-gold-400 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gold-600 dark:text-gold-400 uppercase tracking-wide">
                    Word {index + 1}
                  </p>
                  <p className="text-3xl font-serif text-navy-700 dark:text-white mt-2">
                    {word.korean}
                  </p>
                </div>
                <div className="text-3xl opacity-20">🇰🇷</div>
              </div>
              
              <div className="bg-white dark:bg-charcoal-800 p-3 rounded mb-3">
                <p className="text-sm text-charcoal-500 dark:text-charcoal-400 uppercase tracking-widest">
                  Romanization
                </p>
                <p className="text-lg font-semibold text-charcoal-700 dark:text-charcoal-100">
                  {word.romaja}
                </p>
              </div>

              <div>
                <p className="text-sm text-charcoal-600 dark:text-charcoal-400 uppercase tracking-widest mb-1">
                  English
                </p>
                <p className="text-lg text-charcoal-700 dark:text-charcoal-200">
                  {word.english}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Tip */}
        <div className="bg-gold-50 dark:bg-gold-900 border-l-4 border-gold-400 p-8 rounded-xl">
          <h3 className="text-xl font-serif font-bold text-navy-700 dark:text-gold-300 mb-3">
            💡 Language Learning Tip
          </h3>
          <p className="text-charcoal-700 dark:text-charcoal-100 leading-relaxed">
            Try to use each word in a sentence today. Consistency beats intensity—even 10 words a day compounds into real fluency over time. Check back tomorrow for 10 new words!
          </p>
        </div>

        {/* Motivational Quote */}
        <div className="mt-12 text-center">
          <p className="text-lg font-serif italic text-charcoal-600 dark:text-charcoal-300">
            "Language is the key to understanding different cultures and connecting with people around the world."
          </p>
          <p className="text-sm text-gold-600 dark:text-gold-400 mt-3">
            — Michael Ciaglia
          </p>
        </div>
      </div>
    </section>
  )
}
