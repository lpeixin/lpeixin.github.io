import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { PrologueSection } from './components/PrologueSection';
import { TimelineAndCurve } from './components/TimelineAndCurve';
import { EmperorProfilePanel, EmperorQuickDrawer } from './components/EmperorProfilePanel';
import { RelationshipNetwork } from './components/RelationshipNetwork';
import { SuccessionTree } from './components/SuccessionTree';
import { Footer } from './components/Footer';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [selectedEmperorId, setSelectedEmperorId] = useState<string>('wudi');
  const [networkViewMode, setNetworkViewMode] = useState<'single' | 'global'>('single');
  const [focusedPersonId, setFocusedPersonId] = useState<string | null>(null);
  const [drawerEmperorId, setDrawerEmperorId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('prologue');

  // 同步 html.dark 类名（默认玄黑漆器深色风）
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // 监听滚动位置高亮当前模块导航
  useEffect(() => {
    const sectionIds = ['prologue', 'timeline', 'emperor-profile', 'network', 'succession'];
    const handleScroll = () => {
      const y = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= y) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectEmperor = (emperorId: string, scrollToProfile = false) => {
    setSelectedEmperorId(emperorId);
    if (scrollToProfile) {
      setTimeout(() => scrollToElement('emperor-profile'), 60);
    }
  };

  const handleJumpToPerson = (personId: string, emperorId: string) => {
    setSelectedEmperorId(emperorId);
    setNetworkViewMode('single');
    setFocusedPersonId(personId);
    setTimeout(() => scrollToElement('network'), 60);
  };

  const handleFocusEmperorNetwork = (emperorId: string) => {
    setSelectedEmperorId(emperorId);
    setNetworkViewMode('single');
    setFocusedPersonId(null);
    setTimeout(() => scrollToElement('network'), 60);
  };

  const handleOpenEmperorDrawer = (emperorId: string) => {
    setSelectedEmperorId(emperorId);
    setDrawerEmperorId(emperorId);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((v) => !v)}
        activeSection={activeSection}
      />

      <main className="flex-1">
        <HeroBanner onQuickJump={scrollToElement} />

        {/* 模块一：序章 · 楚汉风云与大汉肇基 */}
        <PrologueSection />

        {/* 模块二：西汉全景时间轴 & 国运兴衰曲线 */}
        <TimelineAndCurve
          selectedEmperorId={selectedEmperorId}
          onSelectEmperor={handleSelectEmperor}
        />

        {/* 模块三：帝王全景档案面板 */}
        <EmperorProfilePanel
          selectedEmperorId={selectedEmperorId}
          onSelectEmperor={(id) => setSelectedEmperorId(id)}
          onJumpToPerson={handleJumpToPerson}
          onFocusEmperorNetwork={handleFocusEmperorNetwork}
        />

        {/* 模块四：核心人物关系图谱 */}
        <RelationshipNetwork
          selectedEmperorId={selectedEmperorId}
          viewMode={networkViewMode}
          onChangeViewMode={setNetworkViewMode}
          onSelectEmperor={(id) => setSelectedEmperorId(id)}
          focusedPersonId={focusedPersonId}
          onSelectPerson={setFocusedPersonId}
          onOpenEmperorDrawer={handleOpenEmperorDrawer}
        />

        {/* 模块五：皇位传承与非正常更迭谱系树 */}
        <SuccessionTree
          selectedEmperorId={selectedEmperorId}
          onOpenEmperorDrawer={handleOpenEmperorDrawer}
        />
      </main>

      <Footer />

      {/* 速览抽屉：从图谱或世系树跳转时无缝预览帝王完整档案 */}
      <EmperorQuickDrawer
        emperorId={drawerEmperorId}
        onClose={() => setDrawerEmperorId(null)}
        onJumpToPerson={handleJumpToPerson}
        onFocusEmperorNetwork={handleFocusEmperorNetwork}
      />
    </div>
  );
}

export default App;
