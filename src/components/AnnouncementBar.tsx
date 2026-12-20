import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';

export function AnnouncementBar() {
  const { t } = useLanguage();
  const { scrollToSection } = useNavigation();

  return (
    <div className="announce">
      <div className="wrap announce-in">
        <span>{t.announcement.text}</span>
        <a
          href="#how"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('how');
          }}
        >
          {t.announcement.link}
          <svg
            className="arr"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
