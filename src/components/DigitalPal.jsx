import React, { useEffect, useRef, useState } from 'react';
import { Container, Button, Col, Row } from 'react-bootstrap';
import DarkModeBtn from './DarkModeBtn';

const DigitalPal = () => {
  const [icon, setIcon] = useState('');
  const [digitalPal, setDigitalPal] = useState('👾');
  const [message, setMessage] = useState('');
  const [isBored, setIsBored] = useState(true);
  const [isHungry, setIsHungry] = useState(false);
  const [isOutside, setIsOutside] = useState(false);
  const [isSleepy, setIsSleepy] = useState(false);
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  // Show an icon and message for 2 seconds, replacing any that are still up
  const respond = (newIcon, newMessage, pal = '👾') => {
    clearTimeout(resetTimer.current);
    setIcon(newIcon);
    setDigitalPal(pal);
    setMessage(newMessage);
    resetTimer.current = setTimeout(() => {
      setIcon('');
      setDigitalPal('👾');
      setMessage('');
    }, 2000);
  };

  const refuse = (newMessage) => respond('🚫', newMessage, '');

  const feed = () => {
    if (!isHungry) return refuse("No thanks! I'm full");
    respond('🍒', 'Mmmmm! That was yummy!');
    setIsHungry(false);
  };

  const play = () => {
    if (!isBored) return refuse("I don't wanna!");
    respond('🎾', "yay! Let's play!");
    setIsBored(false);
    setIsHungry(true);
  };

  const sleep = () => {
    if (!isSleepy) return refuse("I'm not tired!");
    respond('🌙', 'Nite nite ...zzzzz');
    setIsSleepy(false);
    setIsHungry(true);
    setIsBored(true);
  };

  const goInside = () => {
    respond('🏡', "Okay I'm tired...");
    setIsSleepy(true);
    setIsOutside(false);
  };

  const goOutside = () => {
    respond('☀️', 'Yay! I wanna play outside!');
    setIsOutside(true);
  };

  const commands = [
    { name: 'feed', color: 'btn-danger', function: feed },
    { name: 'play', color: 'btn-warning', function: play },
    { name: 'sleep', color: 'btn-primary', function: sleep },
    {
      name: isOutside ? 'go inside' : 'go outside',
      color: 'btn-success',
      function: isOutside ? goInside : goOutside,
    },
  ];

  const commandBtns = commands.map((command, index) => {
    return (
      <Col key={index} md={6} lg={3}>
        <Button
          key={index}
          className={`command-btn text-uppercase ${command.color}`}
          onClick={command.function}
        >
          {command.name}
        </Button>
      </Col>
    );
  });

  return (
    <Container>
      <Row>
        <header className='d-flex justify-content-end'>
          <DarkModeBtn />
        </header>
      </Row>
      <main className='text-center'>
        <h1 className='digital-pal-title'>Digital Pal</h1>
        <Row className='controls'>{commandBtns}</Row>
        <span id='action-icon' className='icon' aria-hidden='true'>
          {icon}
        </span>
        <span
          id='digital-pal'
          className='icon'
          role={digitalPal ? 'img' : undefined}
          aria-label={digitalPal ? 'Your digital pal' : undefined}
        >
          {digitalPal}
        </span>
        <br />
        <p className='h2' role='status'>
          {message}
        </p>
      </main>
    </Container>
  );
};

export default DigitalPal;
