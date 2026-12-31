import { Body, Column, Html, Row } from 'react-email'

export default () => (
  <Html lang="en">
    <Body>
      <Row>
        <Column>Teapot</Column>
        <Column align="right">120 zł</Column>
      </Row>
    </Body>
  </Html>
)
