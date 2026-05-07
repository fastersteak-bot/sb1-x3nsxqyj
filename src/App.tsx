import { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Star, ChevronDown, Cake, Palette, Sparkles, Heart, ArrowRight, CheckCircle, Truck } from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-inter text-stone-800 overflow-x-hidden">

      {/* NAV */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => scrollTo('hero')} className="flex flex-col leading-none text-left group">
            <span className={`font-playfair text-xl font-semibold tracking-wide transition-colors ${scrolled ? 'text-stone-800' : 'text-white'}`}>Babie Lato</span>
            <span className={`text-xs tracking-widest uppercase transition-colors ${scrolled ? 'text-amber-600' : 'text-amber-300'}`}>Cukiernia Artystyczna</span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {[['historia', 'Nasza historia'], ['jak-zamowic', 'Jak zamówić'], ['opinie', 'Opinie'], ['kontakt', 'Kontakt']].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className={`text-sm font-medium transition-colors hover:text-amber-500 ${scrolled ? 'text-stone-600' : 'text-white/90'}`}>
                {label}
              </button>
            ))}
            <a href="tel:516531701" className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all hover:shadow-md flex items-center gap-2">
              <Phone size={14} />
              516 531 701
            </a>
          </nav>

          <button onClick={() => setMenuOpen(v => !v)} className="md:hidden p-2">
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? 'bg-stone-800' : 'bg-white'} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? 'bg-stone-800' : 'bg-white'} ${menuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 transition-all ${scrolled ? 'bg-stone-800' : 'bg-white'} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white/98 backdrop-blur-sm border-t border-stone-100 py-4">
            {[['historia', 'Nasza historia'], ['jak-zamowic', 'Jak zamówić'], ['opinie', 'Opinie'], ['kontakt', 'Kontakt']].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left px-6 py-3 text-stone-700 hover:text-amber-600 hover:bg-stone-50 transition-colors">
                {label}
              </button>
            ))}
            <div className="px-6 pt-2">
              <a href="tel:516531701" className="flex items-center justify-center gap-2 bg-amber-500 text-white py-3 rounded-full font-medium">
                <Phone size={16} /> 516 531 701
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Elegancki tort weselny"
            className="w-full h-full object-cover scale-105"
            style={{ transform: 'scale(1.05)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/80" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-amber-300 text-sm tracking-[0.3em] uppercase font-medium mb-6">Cukiernia Artystyczna · Józefosław k. Warszawy</p>
          <h1 className="font-playfair text-5xl md:text-7xl text-white font-semibold leading-tight mb-6">
            Twój tort to dzieło sztuki,<br />
            <span className="italic text-amber-300">nie tylko deser</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Każdy tort projektujemy wspólnie z Tobą – od szkicu, przez wyjątkowy smak, aż po imponujące dekoracje. Bo najważniejszy dzień zasługuje na coś naprawdę niezapomnianego.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:516531701" className="inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-600 text-white text-lg font-medium px-8 py-4 rounded-full transition-all hover:shadow-xl hover:-translate-y-0.5">
              <Phone size={20} />
              Zamów swój tort – 516 531 701
            </a>
            <button onClick={() => scrollTo('jak-zamowic')} className="inline-flex items-center justify-center gap-2 border border-white/40 hover:border-white/80 text-white text-lg font-medium px-8 py-4 rounded-full transition-all backdrop-blur-sm hover:bg-white/10">
              Jak zamawiać?
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/70 text-sm">
            {['Torty weselne', 'Torty urodzinowe', 'Torty okolicznościowe', 'Dostawa pod wskazany adres'].map(tag => (
              <span key={tag} className="flex items-center gap-1.5"><CheckCircle size={14} className="text-amber-400" />{tag}</span>
            ))}
          </div>
        </div>

        <button onClick={() => scrollTo('historia')} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white/90 transition-colors animate-bounce">
          <ChevronDown size={28} />
        </button>
      </section>

      {/* REVIEWS STRIP */}
      <div className="bg-amber-50 border-y border-amber-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-center sm:text-left">
          <div className="flex text-amber-400 gap-0.5">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
          </div>
          <p className="text-stone-700 text-sm italic">"Tort dojechał w nienaruszonej formie i na czas. Dekoracje są imponujące."</p>
          <span className="text-stone-500 text-sm font-medium whitespace-nowrap">– Szymon & Kasia</span>
        </div>
      </div>

      {/* HISTORIA */}
      <section id="historia" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-amber-600 text-sm tracking-widest uppercase font-medium mb-4">Nasza historia</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-stone-800 leading-tight mb-6">
              Tortowe atelier,<br />
              <span className="italic text-stone-600">gdzie smak spotyka sztukę</span>
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-6">
              Cukiernia Artystyczna Babie Lato to spełnienie marzenia o miejscu, gdzie słodkie dzieła sztuki łączą w sobie niepowtarzalne smaki i niezwykłe dekoracje. Codziennie z pasją i ogromną przyjemnością nasz zespół pracuje nad kolejnymi słodkimi wyzwaniami.
            </p>
            <p className="text-stone-600 text-lg leading-relaxed mb-10">
              Nie boimy się nowych wyzwań ani smaków. Nasze torty ślubne i okolicznościowe zachwycają tym, co niespotykane – i właśnie tego szukasz.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                <span className="font-playfair text-xl font-bold text-amber-700">B</span>
              </div>
              <div>
                <p className="font-medium text-stone-800">Babie Lato</p>
                <p className="text-stone-500 text-sm">od pasji do sztuki</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-lg">
              <img
                src="https://images.pexels.com/photos/5718025/pexels-photo-5718025.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Tworzenie tortu artystycznego"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-lg mt-8">
              <img
                src="https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Elegancki tort weselny z dekoracjami"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="py-24 px-6 bg-stone-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-600 text-sm tracking-widest uppercase font-medium text-center mb-4">Problem i rozwiązanie</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-stone-800 text-center leading-tight mb-4">Znasz to uczucie?</h2>
          <p className="text-stone-500 text-center text-lg max-w-xl mx-auto mb-16">
            Szukasz czegoś wyjątkowego, ale boisz się, że dostaniesz kolejny tort "z katalogu". My robimy to inaczej.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                problem: 'Standardowe torty wyglądają tak samo',
                problemDesc: 'Wszędzie te same wzory, te same smaki. Twój wyjątkowy dzień nie może kończyć się przeciętnym tortem kupionym z półki.',
                solution: 'Twój tort tworzony od zera, specjalnie dla Ciebie',
                solutionDesc: 'Pani Renata – artystka z talentem plastycznym – projektuje każdy tort razem z Tobą, zaczynając od szkicu i rozmowy o Twoich marzeniach.',
                icon: <Palette size={22} />
              },
              {
                problem: 'Strach, że tort nie dotrze lub rozpadnie się w drodze',
                problemDesc: 'Wielki tort na wielkie wydarzenie – a co jeśli coś pójdzie nie tak? To stres, którego nie potrzebujesz w swoim ważnym dniu.',
                solution: 'Dostawa, która dotrzymuje obietnic',
                solutionDesc: '"Tort dojechał do nas w nienaruszonej formie i na czas" – tak mówią nasi klienci. Zamawiasz z dostawą lub odbiorem osobistym, zawsze bez stresu.',
                icon: <Truck size={22} />
              }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-100">
                <div className="p-8 border-b border-stone-100 bg-stone-50/50">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-400 shrink-0 mt-0.5">
                      <span className="text-lg">:(</span>
                    </div>
                    <div>
                      <p className="font-semibold text-stone-700 mb-2">{item.problem}</p>
                      <p className="text-stone-500 text-sm leading-relaxed">{item.problemDesc}</p>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-2 text-amber-500">
                    <ArrowRight size={16} />
                    <span className="text-xs font-medium tracking-wide uppercase text-amber-600">Nasze rozwiązanie</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-stone-800 mb-2">{item.solution}</p>
                      <p className="text-stone-500 text-sm leading-relaxed">{item.solutionDesc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JAK ZAMOWIC */}
      <section id="jak-zamowic" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-600 text-sm tracking-widest uppercase font-medium text-center mb-4">Jak zamówić</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-stone-800 text-center leading-tight mb-4">
            Trzy proste kroki<br />
            <span className="italic text-stone-500">do tortu marzeń</span>
          </h2>
          <p className="text-stone-500 text-center text-lg max-w-xl mx-auto mb-16">
            Zamawianie u nas jest łatwe i przyjemne – tak jak powinno być przy przygotowaniu czegoś wyjątkowego.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-14">
            {[
              {
                num: '01',
                icon: <Phone size={28} />,
                title: 'Zadzwoń lub napisz',
                desc: 'Skontaktuj się z nami pod numer 516 531 701. Opowiedz o okazji, oczekiwaniach i marzeniach dotyczących Twojego tortu.'
              },
              {
                num: '02',
                icon: <Palette size={28} />,
                title: 'Wspólnie projektujemy',
                desc: 'Pani Renata przygotuje szkic i omówi z Tobą smak, wygląd i dekoracje. Żaden szczegół nie jest za mały, by go uwzględnić.'
              },
              {
                num: '03',
                icon: <Cake size={28} />,
                title: 'Odbierz lub zamów dostawę',
                desc: 'Twój tort jest gotowy – odbierz go w Józefosławiu lub zamów dostawę. Słodkie dzieło sztuki trafi do Ciebie bez szwanku i na czas.'
              }
            ].map((step, i) => (
              <div key={i} className="relative group">
                {i < 2 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-px border-t-2 border-dashed border-amber-200 z-0" style={{ width: 'calc(100% - 3rem)', left: 'calc(50% + 3rem)' }} />
                )}
                <div className="relative z-10 text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mx-auto group-hover:bg-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                      {step.icon}
                    </div>
                    <span className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-stone-800 mb-3">{step.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="tel:516531701" className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white text-lg font-medium px-10 py-4 rounded-full transition-all hover:shadow-xl hover:-translate-y-0.5">
              <Phone size={20} />
              Zadzwoń teraz: 516 531 701
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 px-6 bg-stone-900">
        <div className="max-w-6xl mx-auto">
          <p className="text-amber-400 text-sm tracking-widest uppercase font-medium text-center mb-4">Galeria</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-white text-center leading-tight mb-16">
            Każdy tort to <span className="italic text-amber-300">odrębna historia</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: 'https://images.pexels.com/photos/1175695/pexels-photo-1175695.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Tort weselny wielopiętrowy', span: 'row-span-2' },
              { src: 'https://images.pexels.com/photos/913137/pexels-photo-913137.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Tort urodzinowy z kwiatami' },
              { src: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Elegancki tort artystyczny' },
              { src: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Tort na uroczystość', span: 'col-span-2' },
              { src: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Tort bezowy z owocami' },
              { src: 'https://images.pexels.com/photos/2144200/pexels-photo-2144200.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Miniaturowe torty' },
            ].map((img, i) => (
              <div key={i} className={`rounded-xl overflow-hidden ${img.span || ''} aspect-square group cursor-pointer`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DLACZEGO */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-600 text-sm tracking-widest uppercase font-medium text-center mb-4">Dlaczego Babie Lato</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-stone-800 text-center leading-tight mb-4">
            Co wyróżnia nasze torty
          </h2>
          <p className="text-stone-500 text-center text-lg max-w-xl mx-auto mb-16">
            Wyciągnięte wprost z opinii Twoich przyszłych sąsiadów przy stole weselnym.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Palette size={32} />,
                title: 'Talent plastyczny Pani Renaty',
                desc: 'Dekoracje, które zachwycają – każdy szczegół jest przemyślany i tworzony ręcznie z prawdziwą pasją artystyczną.'
              },
              {
                icon: <Sparkles size={32} />,
                title: 'Niespotykane, wyjątkowe smaki',
                desc: 'Bezowe z owocami, kompozycje zaskakujące podniebienie – odważne połączenia, które zawsze trafiają w gust.'
              },
              {
                icon: <Heart size={32} />,
                title: 'Projekt szyty na miarę',
                desc: 'Każdy tort poprzedzony szkicem i rozmową. Twoje preferencje, Twój styl – zrealizowany do ostatniego centymetra dekoracji.'
              }
            ].map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl border border-stone-100 hover:border-amber-200 hover:shadow-md transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 mx-auto mb-6 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="font-playfair text-xl font-semibold text-stone-800 mb-3">{item.title}</h3>
                <p className="text-stone-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPINIE */}
      <section id="opinie" className="py-24 px-6 bg-amber-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-600 text-sm tracking-widest uppercase font-medium text-center mb-4">Opinie klientów · Google</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-stone-800 text-center leading-tight mb-4">
            Co mówią ci,<br />
            <span className="italic text-stone-500">którzy już spróbowali</span>
          </h2>
          <p className="text-stone-500 text-center text-lg max-w-xl mx-auto mb-16">
            Nasze torty mówią same za siebie – ale niech powiedzą to klienci.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: 'Nasz tort weselny był piękny, pyszny i dopasowany do nas. Dostępne smaki są niespotykane, ale wciąż bardzo smaczne. Dekoracje są imponujące. Tort dojechał w nienaruszonej formie i na czas.',
                name: 'Szymon & Kasia Dusza',
                sub: 'Tort weselny · 3 miesiące temu',
                initials: 'SK'
              },
              {
                text: 'Zamawiałam torty u Pani Renaty kilkukrotnie. Wszystkie obłędne. Mój ulubiony to tort bezowy z owocami. Obsługa mega profesjonalna. Dzięki wypiekom urodziny Syna i Święta są zawsze udane.',
                name: 'Marta Paśnicka',
                sub: 'Torty wielokrotnie · 5 miesięcy temu',
                initials: 'MP'
              },
              {
                text: 'Renata z Cukierni Babie Lato to prawdziwa tortowa artystka – mam z nią niejedną współpracę za sobą i niejedną (mam nadzieję!) przed sobą. Potrafi sprostać każdemu cukierniczemu wyzwaniu.',
                name: 'Anna Żuk',
                sub: 'Lokalny przewodnik · wielokrotna współpraca',
                initials: 'AZ'
              }
            ].map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-amber-100 flex flex-col">
                <div className="flex text-amber-400 gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-stone-600 leading-relaxed text-sm italic flex-1 mb-6">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {r.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800 text-sm">{r.name}</p>
                    <p className="text-stone-400 text-xs">{r.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 bg-stone-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-amber-400 text-sm tracking-widest uppercase font-medium mb-4">Zacznijmy razem</p>
          <h2 className="font-playfair text-4xl md:text-6xl font-semibold text-white leading-tight mb-6">
            Zarezerwuj swój tort<br />
            <span className="italic text-amber-300">już dziś</span>
          </h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto mb-10">
            Nie czekaj na ostatnią chwilę. Wyjątkowe torty wymagają czasu i miłości – skontaktuj się z nami i zacznijmy projektować razem.
          </p>
          <a href="tel:516531701" className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white text-xl font-medium px-12 py-5 rounded-full transition-all hover:shadow-2xl hover:-translate-y-1">
            <Phone size={22} />
            Zadzwoń: 516 531 701
          </a>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-600 text-sm tracking-widest uppercase font-medium text-center mb-4">Kontakt</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-stone-800 text-center leading-tight mb-16">
            Znajdziesz nas tu
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Phone size={28} />,
                title: 'Telefon',
                lines: ['516 531 701'],
                sub: 'zadzwoń lub napisz SMS',
                href: 'tel:516531701'
              },
              {
                icon: <MapPin size={28} />,
                title: 'Adres',
                lines: ['Wiejska 54b, Józefosław', '05-500, okolice Warszawy'],
                sub: null,
                href: null
              },
              {
                icon: <Clock size={28} />,
                title: 'Godziny otwarcia',
                lines: ['Pon – Sob: 9:00–17:00'],
                sub: 'Niedziela: zamknięte',
                href: null
              }
            ].map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl border border-stone-100 hover:border-amber-200 hover:shadow-md transition-all">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 mx-auto mb-5">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-stone-800 mb-3">{item.title}</h3>
                {item.lines.map((line, j) => (
                  item.href
                    ? <a key={j} href={item.href} className="block text-amber-600 font-medium text-lg hover:text-amber-700 transition-colors">{line}</a>
                    : <p key={j} className="text-stone-600">{line}</p>
                ))}
                {item.sub && <p className="text-stone-400 text-sm mt-1">{item.sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-white py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-8 border-b border-stone-800">
            <div>
              <p className="font-playfair text-2xl font-semibold">Babie Lato</p>
              <p className="text-amber-400 text-sm tracking-widest uppercase">Cukiernia Artystyczna</p>
            </div>
            <a href="tel:516531701" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full transition-colors font-medium">
              <Phone size={16} />
              516 531 701
            </a>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-stone-500 text-sm">
            <p>Cukiernia Artystyczna Babie Lato · Wiejska 54b, 05-500 Józefosław</p>
            <p>Torty na zamówienie z dostawą lub odbiorem osobistym · okolice Warszawy</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
