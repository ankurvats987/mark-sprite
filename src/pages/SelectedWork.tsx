import React from "react";
import { PixelArt } from "../components/PixelArt.js";
import {
  chatBubble,
  ticTacToe,
  terminal,
  projectColors,
  cloud,
  cloudColors,
} from "../components/ProjectSprites.js";
import { Grain } from "../components/Grain.js";

const projects = [
  {
    name: "Whispher",
    description: "A microblogging app.",
    sprite: chatBubble,
  },
  {
    name: "Tic-Tac-Toe",
    description: "Online multiplayer using Java sockets.",
    sprite: ticTacToe,
  },
  {
    name: "MarkSprite",
    description: "React to SVG for READMEs.",
    sprite: terminal,
  },
];

export const SelectedWork = (
  <div
    className="selected-work"
    style={{
      display: "flex",
      flexDirection: "column",
      position: "relative",
      width: "100%",
      height: "100%",
      backgroundColor: "#FADBAE",
      boxSizing: "border-box",
    }}
  >
    <div
      className="header"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        height: 186,
        flexShrink: 0,
        padding: "0 32px",
        boxSizing: "border-box",
        backgroundColor: "#3986A1",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: 24,
          bottom: 32,
        }}
      >
        <PixelArt sprite={cloud} colors={cloudColors} pixelSize={6} />
      </div>

      <h1
        style={{
          fontSize: 64,
          fontWeight: 900,
          fontStyle: "italic",
          lineHeight: 0.95,
          whiteSpace: "pre",
          margin: 0,
          color: "#FAD8A7",
        }}
      >
        {"SELECTED\nWORK"}
      </h1>
    </div>

    <div
      className="projects"
      style={{
        padding: 32,
        color: "#172334",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      {projects.map((project, idx) => (
        <div
          style={{
            flex: 1,
            display: "flex",
            gap: 32,
            paddingBottom: 16,
            ...(idx !== projects.length - 1 && {
              borderBottom: "3px solid #3986A1",
            }),
          }}
        >
          <div
            className="icon"
            style={{
              //   flex: 1,
              display: "flex",
              backgroundColor: "#CD331E",
              height: 110,
              width: 110,
              borderRadius: 18,
              flexShrink: 0,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <PixelArt
              sprite={project.sprite}
              colors={projectColors}
              pixelSize={4}
            />
          </div>

          <div
            className="detail"
            style={{
              //   flex: 4,
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <h2
              style={{
                fontSize: 40,
                fontStyle: "italic",
                fontWeight: 900,
                margin: 0,
              }}
            >
              {project.name}
            </h2>

            <p
              style={{
                fontSize: 24,
                fontStyle: "italic",
                fontWeight: 200,
                margin: 0,
              }}
            >
              {project.description}
            </p>
          </div>
        </div>
      ))}
    </div>

    <Grain width={430} height={740} opacity={0.2} />
  </div>
);
