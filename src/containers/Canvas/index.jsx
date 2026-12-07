import React from 'react';
import PropTypes from 'prop-types';
import Particles from 'react-tsparticles';

// The firm's network-of-dots motif, now drawn inside the hero's visual
// panel instead of behind the whole page.
const CanvasContainer = ({ className }) => (
  <Particles
    id="tsparticles"
    className={className}
    options={{
      fullScreen: { enable: false },
      background: {
        color: {
          value: 'transparent',
        },
      },
      fpsLimit: 30,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: 'push',
          },
          onHover: {
            enable: true,
            mode: 'grab',
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: 200,
            links: { opacity: 0.7 },
          },
          bubble: {
            distance: 140,
            duration: 2,
            opacity: 0.8,
            size: 40,
          },
          push: {
            quantity: 1,
          },
          repulse: {
            distance: 200,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: ['#3b55c4', '#d1ff68'],
        },
        links: {
          color: '#6f84d8',
          distance: 260,
          enable: true,
          opacity: 0.35,
          width: 1,
        },
        collisions: {
          enable: false,
        },
        move: {
          direction: 'none',
          enable: true,
          outMode: 'destroy',
          random: true,
          speed: 0.6,
          straight: true,
        },
        number: {
          density: {
            enable: true,
            area: 1000,
          },
          value: 34,
        },
        opacity: {
          value: 0.55,
        },
        shape: {
          type: 'circle',
        },
        size: {
          random: true,
          value: 14,
        },
      },
      detectRetina: true,
    }}
  />
);

CanvasContainer.propTypes = {
  className: PropTypes.string,
};

CanvasContainer.defaultProps = {
  className: '',
};

export default CanvasContainer;
