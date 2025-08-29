import Inbox from './Inbox'
import Starred from './Starred'
import HideRead from './HideRead'
import './styles/LeftMenu.css'

function LeftMenu(props) {
  return (
      <nav className="left-menu">
        <ul className="inbox-list">
          <Inbox
            currentTab={props.currentTab}
            setCurrentTab={props.setCurrentTab}
            unreadEmails={props.unreadEmails}
            setShowEmails={props.setShowEmails}
            setShowEmail={props.setShowEmail}
          />
          <Starred
            currentTab={props.currentTab}
            setCurrentTab={props.setCurrentTab}
            starredEmails={props.starredEmails}
            setShowEmails={props.setShowEmails}
            setShowEmail={props.setShowEmail}
          />
          <HideRead
            hideRead={props.hideRead}
            setHideRead={props.setHideRead}
          />
        </ul>
      </nav>
  )
}

export default LeftMenu