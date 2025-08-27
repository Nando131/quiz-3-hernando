// app/grid-quiz.js
'use client';

import React from 'react';
import { Row, Col } from 'antd';

export default function GridQuiz() {
  return (
    <div style={{ padding: 24 }}>
      <Row gutter={16}>
        <Col xs={24} md={6}>
          <div style={{ background: '#1677ff', color: '#fff', padding: 20, textAlign: 'center' }}>
            Column 1
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ background: '#52c41a', color: '#fff', padding: 20, textAlign: 'center' }}>
            Column 2
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ background: '#fa8c16', color: '#fff', padding: 20, textAlign: 'center' }}>
            Column 3
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ background: '#eb2f96', color: '#fff', padding: 20, textAlign: 'center' }}>
            Column 4
          </div>
        </Col>
      </Row>
    </div>
  );
}
