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

interface AdventurePageProps {
  onBack: () => void
}

export const AdventurePage: React.FC<AdventurePageProps> = ({ onBack }) => {
  // Get 10 words based on today's date
  const dailyVocab = useMemo(() => {
    const today = new Date()
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000)
    
    const shuffled = [...koreanVocab]
    const seed = dayOfYear % shuffled.length
    
    const result = []
    for (let i = 0; i < 10; i++) {
      result.push(shuffled[(seed + i) % shuffled.length])
    }
    return result
  }, [])

  return (
    <div className="w-full min-h-screen bg-white dark:bg-charcoal-900 transition-colors duration-300">
      {/* Back Button */}
      <div className="sticky top-0 z-40 bg-white dark:bg-charcoal-900 border-b border-charcoal-200 dark:border-charcoal-700 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-navy-600 dark:text-gold-400 hover:text-navy-700 dark:hover:text-gold-300 font-semibold transition-colors"
          >
            ← Back to Portfolio
          </button>
        </div>
      </div>

      <main>
        {/* Favorite Places Section */}
        <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-charcoal-900">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-700 dark:text-gold-400 mb-4">
                My Favorite Places
              </h1>
              <p className="text-lg text-charcoal-600 dark:text-charcoal-300">
                Destinations that inspire me and places I can't wait to return to
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Costa Rica */}
              <div className="md:col-span-2 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 p-8 rounded-xl hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🇨🇷</div>
                <h3 className="text-2xl font-serif font-bold text-navy-700 dark:text-white mb-3">
                  Costa Rica - Paradise Found
                </h3>
                <p className="text-charcoal-700 dark:text-charcoal-100 mb-6">
                  Pristine beaches, lush rainforests, and the warmth of "Pura Vida" living. A place that feels like home.
                </p>
                <div className="rounded-xl overflow-hidden h-96 mb-4">
                  <video 
                    src="/Images/Costa Rica.MOV"
                    controls
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Experience:</strong> Zip-lining through canopies, beach relaxation, wildlife encounters
                  </p>
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Vibe:</strong> "Pura Vida" - this is what life is about
                  </p>
                </div>
              </div>

              {/* Italy */}
              <div className="bg-gradient-to-br from-gold-50 to-gold-100 dark:from-gold-900 dark:to-gold-800 p-8 rounded-xl hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🇮🇹</div>
                <h3 className="text-2xl font-serif font-bold text-navy-700 dark:text-white mb-3">
                  Italy
                </h3>
                <p className="text-charcoal-700 dark:text-charcoal-100 mb-4">
                  Home of my heritage. The Amalfi Coast, Roman history, and pasta made by hand in small villages. Every corner tells a story.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Must-visit:</strong> Amalfi Coast, Rome, Florence, Venice
                  </p>
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Best time:</strong> May-September
                  </p>
                </div>
              </div>

              {/* Greece */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 p-8 rounded-xl hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🇬🇷</div>
                <h3 className="text-2xl font-serif font-bold text-navy-700 dark:text-white mb-3">
                  Greece
                </h3>
                <p className="text-charcoal-700 dark:text-charcoal-100 mb-4">
                  Santorini sunsets, fresh Mediterranean seafood, and island life at its finest. The islands are calling.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Must-visit:</strong> Santorini, Mykonos, Crete, Athens
                  </p>
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Best time:</strong> April-October
                  </p>
                </div>
              </div>

              {/* Japan */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 p-8 rounded-xl hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🇯🇵</div>
                <h3 className="text-2xl font-serif font-bold text-navy-700 dark:text-white mb-3">
                  Japan
                </h3>
                <p className="text-charcoal-700 dark:text-charcoal-100 mb-4">
                  The blend of ancient tradition and cutting-edge modernity. Hiking in the Alps, street food in Tokyo, and temples in Kyoto.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Must-visit:</strong> Tokyo, Kyoto, Mt. Fuji, Osaka
                  </p>
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Best time:</strong> March-May, September-November
                  </p>
                </div>
              </div>

              {/* Spain */}
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800 p-8 rounded-xl hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🇪🇸</div>
                <h3 className="text-2xl font-serif font-bold text-navy-700 dark:text-white mb-3">
                  Spain
                </h3>
                <p className="text-charcoal-700 dark:text-charcoal-100 mb-4">
                  Flamenco, tapas, and the vibrant energy of Barcelona and Madrid. I'm improving my Spanish here.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Must-visit:</strong> Barcelona, Madrid, Seville, Costa del Sol
                  </p>
                  <p className="text-sm text-charcoal-600 dark:text-charcoal-300">
                    <strong>Best time:</strong> April-June, September-October
                  </p>
                </div>
              </div>
            </div>

            {/* Special Moments */}
            <div className="mt-16 pt-12 border-t border-charcoal-200 dark:border-charcoal-700">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-700 dark:text-gold-400 mb-12 text-center">
                Life's Special Moments
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Friend's Wedding */}
                <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src="/Images/friends wedding.jpg" 
                    alt="Friend's Wedding Celebration" 
                    className="w-full h-96 object-cover"
                  />
                  <div className="bg-navy-50 dark:bg-navy-900 p-6">
                    <h3 className="text-2xl font-serif font-bold text-navy-700 dark:text-white mb-3">
                      💍 Celebrating Love
                    </h3>
                    <p className="text-charcoal-600 dark:text-charcoal-200">
                      Being part of important moments with friends. Life is best lived surrounded by the people you love.
                    </p>
                  </div>
                </div>

                {/* Belmar 5 Miler */}
                <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src="/Images/Belmar 5 miler.jpg" 
                    alt="Belmar 5 Miler Race" 
                    className="w-full h-96 object-cover"
                  />
                  <div className="bg-navy-50 dark:bg-navy-900 p-6">
                    <h3 className="text-2xl font-serif font-bold text-navy-700 dark:text-white mb-3">
                      🏃 Belmar 5 Miler
                    </h3>
                    <p className="text-charcoal-600 dark:text-charcoal-200">
                      Staying active and pushing my limits. Every race is a reminder that consistency and dedication pay off.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Language Learning Section */}
        <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-charcoal-50 dark:bg-charcoal-800">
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
          </div>
        </section>
      </main>
    </div>
  )
}
