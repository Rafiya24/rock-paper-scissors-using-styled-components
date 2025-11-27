import {Component} from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'
import './App.css'
import {
  Container,
  TopContainer,
  Para,
  ScoreContainer,
  Heading,
  Span,
  UnorderedList,
  Button,
  Image,
  ResultContainer,
  CustumButton,
  PopupContainer,
} from './styledComponents'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class App extends Component {
  state = {
    you: '',
    opponent: '',
    result: '',
    score: 0,
    isGameRunning: true,
    yourImg: '',
    oppImg: '',
  }

  decideWinner = (you, opp) => {
    if (you === opp) {
      return 'IT IS DRAW'
    }
    if (
      (you === 'PAPER' && opp === 'ROCK') ||
      (you === 'SCISSORS' && opp === 'PAPER') ||
      (you === 'ROCK' && opp === 'SCISSORS')
    ) {
      return 'YOU WON'
    }
    return 'YOU LOSE'
  }

  renderScore = (result, prevScore) => {
    let score
    if (result === 'YOU WON') {
      score = prevScore + 1
    } else if (result === 'YOU LOSE') {
      score = prevScore - 1
    } else {
      score = prevScore
    }
    return score
  }

  onClickItem = clickedItem => {
    const {score} = this.state

    choicesList.find(each => {
      if (each.id === clickedItem) {
        this.setState({yourImg: each.imageUrl})
      }
    })

    const opponentClickedItem =
      choicesList[Math.floor(Math.random() * choicesList.length)].id

    choicesList.find(each => {
      if (each.id === opponentClickedItem) {
        this.setState({oppImg: each.imageUrl})
      }
    })

    const result = this.decideWinner(clickedItem, opponentClickedItem)
    const newScore = this.renderScore(result, score)
    console.log(newScore)

    this.setState({
      you: clickedItem,
      opponent: opponentClickedItem,
      result,
      score: newScore,
      isGameRunning: false,
    })
  }

  renderGame = () => (
    <>
      {choicesList.map(each => {
        const onClick = () => {
          this.onClickItem(each.id)
        }
        return (
          <li key={each.id}>
            <Button
              onClick={onClick}
              data-testid={each.id.toLowerCase() + 'Button'}
            >
              <Image src={each.imageUrl} alt={each.id} />
            </Button>
          </li>
        )
      })}
    </>
  )

  onClickAgain = () => {
    this.setState({isGameRunning: true})
  }

  renderResult = () => {
    const {result, yourImg, oppImg} = this.state
    console.log(yourImg)

    return (
      <ResultContainer>
        <ResultContainer sub>
          <Para>You</Para>
          <Image src={yourImg} alt="your choice" />
        </ResultContainer>
        <ResultContainer sub>
          <Para>Opponent</Para>
          <Image src={oppImg} alt="opponent choice" />
        </ResultContainer>
        <ResultContainer sub>
          <Para title>{result}</Para>
          <CustumButton onClick={this.onClickAgain}>PLAY AGAIN</CustumButton>
        </ResultContainer>
      </ResultContainer>
    )
  }

  render() {
    const {score, isGameRunning} = this.state

    return (
      <Container>
        <TopContainer>
          <div>
            <Heading>ROCK PAPER SCISSORS</Heading>
          </div>
          <>
            <ScoreContainer>
              <Para>Score</Para>
              <Para score>{score}</Para>
            </ScoreContainer>
          </>
        </TopContainer>
        <UnorderedList>
          {isGameRunning ? this.renderGame() : this.renderResult()}
        </UnorderedList>

        <Popup
          trigger={<CustumButton type="button">Rules</CustumButton>}
          position="top center"
        >
          {close => (
            <>
              <PopupContainer>
                <button type="button" onClick={() => close()}>
                  <RiCloseLine />
                </button>

                <Image
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </PopupContainer>
            </>
          )}
        </Popup>
      </Container>
    )
  }
}

export default App
