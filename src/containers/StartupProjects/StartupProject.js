import React, { useContext } from "react";
import StyleContext from "../../contexts/StyleContext";
import { bigProjects } from "../../portfolio";
import "./StartupProjects.scss";

export default function StartupProject() {
  const { isDark } = useContext(StyleContext);

  if (!bigProjects || !bigProjects.display) {
    return null;
  }

  function openUrlInNewTab(url) {
    if (!url) {
      return;
    }
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (win) {
      win.focus();
    }
  }

  return (
    <div className="main" id="projects">
      <div className="startup-project-main-div">
        <div className="text-center">
          <h1
            className={
              isDark
                ? "dark-mode heading startup-project-title"
                : "heading startup-project-title"
            }
          >
            {bigProjects.title}
          </h1>
          <p
            className={
              isDark
                ? "dark-mode subTitle startup-project-subtitle"
                : "subTitle startup-project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            marginTop: "28px"
          }}
        >
          {bigProjects.projects.map((project, index) => (
            <div
              key={index}
              style={{
                backgroundColor: isDark ? "#171c28" : "#244734",
                color: "#ffffff",
                borderRadius: "24px",
                padding: "28px",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                boxShadow: "0 14px 32px rgba(0, 0, 0, 0.22)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "8px"
                }}
              >
                {project.category && (
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "700",
                      letterSpacing: "1.2px",
                      opacity: 0.85,
                      textTransform: "uppercase"
                    }}
                  >
                    {project.category}
                  </span>
                )}

                {project.status && (
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      letterSpacing: "1px",
                      padding: "5px 12px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(255, 255, 255, 0.14)",
                      border: "1px solid rgba(255, 255, 255, 0.24)"
                    }}
                  >
                    {project.status}
                  </span>
                )}
              </div>

              <h2
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "30px",
                  fontWeight: "800",
                  lineHeight: 1.2
                }}
              >
                {project.projectName}
              </h2>

              <p
                style={{
                  margin: "0 0 18px 0",
                  fontSize: "15px",
                  lineHeight: 1.65,
                  opacity: 0.92,
                  maxWidth: "920px"
                }}
              >
                {project.projectDesc}
              </p>

              {project.tags && project.tags.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "22px"
                  }}
                >
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        letterSpacing: "0.8px",
                        padding: "6px 12px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        border: "1px solid rgba(255, 255, 255, 0.2)"
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {project.screens && project.screens.length > 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "18px",
                    overflowX: "auto",
                    paddingBottom: "14px",
                    scrollBehavior: "smooth"
                  }}
                >
                  {project.screens.map((screen, sIdx) => (
                    <div
                      key={sIdx}
                      style={{
                        minWidth: "200px",
                        maxWidth: "200px",
                        flexShrink: 0,
                        textAlign: "center"
                      }}
                    >
                      <div
                        style={{
                          backgroundColor: "#ffffff",
                          borderRadius: "24px",
                          padding: "8px",
                          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)"
                        }}
                      >
                        <img
                          src={screen.src}
                          alt={screen.label}
                          style={{
                            width: "100%",
                            height: "360px",
                            objectFit: "cover",
                            borderRadius: "18px",
                            display: "block"
                          }}
                        />
                      </div>
                      <div
                        style={{
                          marginTop: "10px",
                          fontSize: "12px",
                          fontWeight: "700",
                          letterSpacing: "1px",
                          opacity: 0.9,
                          textTransform: "uppercase"
                        }}
                      >
                        {screen.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                project.image && (
                  <div style={{ marginTop: "8px" }}>
                    <img
                      src={project.image}
                      alt={project.projectName}
                      style={{
                        maxWidth: "240px",
                        borderRadius: "18px",
                        display: "block"
                      }}
                    />
                  </div>
                )
              )}

              {project.footerLink && project.footerLink.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginTop: "18px"
                  }}
                >
                  {project.footerLink.map((link, lIdx) => (
                    <button
                      key={lIdx}
                      type="button"
                      onClick={() => openUrlInNewTab(link.url)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "999px",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        backgroundColor: "rgba(255, 255, 255, 0.14)",
                        color: "#ffffff",
                        fontWeight: "700",
                        fontSize: "12px",
                        cursor: "pointer"
                      }}
                    >
                      {link.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}