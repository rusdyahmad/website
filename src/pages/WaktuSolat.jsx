import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function WaktuSolat() {
  const title = "Waktu Solat by RA — Prayer Times & Qiblah";
  const description =
    "Malaysia prayer time app with countdowns, daily timetable, Qiblah finder, widgets, and notifications. Built with Flutter for Android and iOS.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Waktu Solat by RA",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Android, iOS",
    description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: "RA",
      url: "https://rusdy.com/",
    },
    url: "https://rusdy.com/waktusolat",
    image: "https://rusdy.com/assets/waktusolat.jpg",
  };

  const screens = [
    { file: "ios-prayer-times.webp", label: "Daily prayer times and next-prayer countdown" },
    { file: "ios-qiblah.webp", label: "Qiblah bearing from true north" },
    { file: "ios-zones.webp", label: "Prayer-zone selection" },
    { file: "ios-widget.webp", label: "Waktu Solat widget on the iPhone Home Screen" },
  ];

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/waktusolat"
        type="article"
        image="/assets/waktusolat.jpg"
        jsonLd={jsonLd}
      />

      {/* Breadcrumb strip */}
      <div className="back-strip">
        <Link to="/#work" className="back-link">
          ← cd .. // return_to_work
        </Link>
        <span className="dim">~/projects/waktusolat</span>
      </div>

      {/* Case Hero */}
      <section className="case-hero px">
        <div className="case-hero-inner">
          <div className="rv">
            <span className="tag xs up">[06] // case_study · mobile_app</span>
            <h1>
              Waktu<br />
              <span className="o">Solat</span><span className="acc">.</span>
            </h1>
            <p className="lead">
              Waktu Solat by RA is a Flutter app for daily prayer times, Qiblah, and reminders.
              It uses JAKIM e-Solat schedules for Malaysia and keeps downloaded timetables
              available offline.
            </p>

            <div className="case-meta-box">
              <table className="sys">
                <tbody>
                  <tr>
                    <td>PLATFORM</td>
                    <td>
                      <span className="ok">Android + iOS</span> (Flutter)
                    </td>
                  </tr>
                  <tr>
                    <td>CORE SPECS</td>
                    <td>Prayer timetable · Next-prayer countdown · Qiblah finder · Home-screen widgets</td>
                  </tr>
                  <tr>
                    <td>DATA PIPELINE</td>
                    <td>Official Malaysia e-Solat API with offline caching and automatic yearly downloads when the app is active</td>
                  </tr>
                  <tr>
                    <td>STATUS</td>
                    <td><span className="led"></span><span className="ok">AVAILABLE ON GOOGLE PLAY</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="case-actions">
              <a
                className="btn p"
                href="https://play.google.com/store/apps/details?id=com.waktusolat.rusdyahmad"
                target="_blank"
                rel="noopener noreferrer"
              >
                get_on_google_play →
              </a>
              <Link className="btn btn-ghost" to="/#work">
                ./all_builds
              </Link>
            </div>

            <div className="case-sublinks">
              <span className="dim">docs:</span>
              <Link to="/waktusolat/privacy">Privacy Policy</Link>
              <Link to="/waktusolat/terms">Terms of Service</Link>
              <Link to="/waktusolat/support">Support</Link>
            </div>
          </div>

          <div className="case-hero-media rv">
            <div className="shot contain" style={{ "--tint": "#2F7D3A" }}>
              <img
                src="/assets/waktusolat.jpg"
                alt="Waktu Solat app icon"
                style={{ objectPosition: "center" }}
              />
              <span className="hud"></span>
              <span className="lbl">/waktusolat</span>
            </div>
          </div>
        </div>
      </section>

      {/* Case Details Grid */}
      <section className="case-grid">
        <div className="case-card rv">
          <span className="tag xs up">[01] // scope_delivery</span>
          <h3 style={{ marginTop: "12px" }}>What I built</h3>
          <ul>
            <li>Prayer time schedule with next prayer countdown and daily timetable.</li>
            <li>Qiblah compass with a fixed true-north diagram when live heading is unavailable.</li>
            <li>Home-screen widgets with compact, wide, and grid layouts.</li>
            <li>Notification scheduling and azan audio triggers for daily prayer times.</li>
            <li>Zone picker supporting all Malaysian states and federal territories.</li>
          </ul>
        </div>
        <div className="case-card rv">
          <span className="tag xs up">[02] // engineering</span>
          <h3 style={{ marginTop: "12px" }}>Technical highlights</h3>
          <ul>
            <li>Flutter and Dart with Malay, English, and Indonesian interface options.</li>
            <li>Native widgets for Android and WidgetKit for iOS.</li>
            <li>Location-assisted zone selection and Hijri dates.</li>
            <li>Resilient API-driven updates using the official JAKIM e-Solat endpoint.</li>
            <li>Date lookups accept Malay, English, and ISO formats.</li>
          </ul>
        </div>
      </section>

      {/* Stack Section */}
      <section className="case-stack-sec px rv">
        <div>
          <span className="tag xs up">{"// stack_architecture"}</span>
          <h4 style={{ marginTop: "8px" }}>Flutter with native widgets</h4>
        </div>
        <div className="chips">
          <span className="chip">Flutter</span>
          <span className="chip">Dart</span>
          <span className="chip">iOS Widgets</span>
          <span className="chip">Android Widgets</span>
          <span className="chip">Compass API</span>
          <span className="chip">Notifications</span>
        </div>
      </section>

      {/* Screen Gallery */}
      <section className="gallery-sec px">
        <div className="sh" style={{ paddingTop: 0, paddingBottom: "24px" }}>
          <span className="tag xs up">{"// interface_telemetry"}</span>
          <h2 className="rv">App screens <span className="o">in action.</span></h2>
          <span className="xs up dim right">04 captures</span>
        </div>
        <div className="gallery-grid">
          {screens.map(({ file, label }) => (
            <div className="gallery-item rv" key={file}>
              <div className="shot">
                <img
                  src={`/projects/waktusolat/${file}`}
                  alt={label}
                  loading="lazy"
                />
                <span className="hud"></span>
                <span className="lbl">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
