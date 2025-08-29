
import calendlyImage from '../assets/images/calendly.png'
import notionImage from '../assets/images/notion.jpg'
import zoomjoinImage from '../assets/images/zoomjoin.png'


export default [
  {
    id: 1,
    sender: `Zoom`,
    title: `Cloud Recording - Nicolas Marcora's Personal Meeting Room is now available`,
    starred: false,
    read: true,
    senderEmail: `zoom-noreply@zoom.com`,
    textContent: `Your cloud recording is now available. Click the link below to view or share your recording. Please note that it may take several minutes for the recording to become available.`,
    image: zoomjoinImage
  },
  {
    id: 2,
    sender: `Zoom`,
    title: `Sean Davison has joined your Personal Meeting Room`,
    starred: false,
    read: false,
    senderEmail: `zoom-noreply@zoom.com`,
    textContent: `We wanted to let you know that Sean Davison has joined your Personal Meeting Room. You can start your meeting at any time by joining your Personal Meeting Room`,
    image: zoomjoinImage
  },
  {
    id: 3,
    sender: `Notion`,
    title: `1 update in Boolean`,
    starred: true,
    read: true,
    senderEmail: `NotionSupport@notion.com`,
    textContent: `New comment in "Project Brainstorming" @here I think we should also consider adding a section for user feedback. What do you all think?`,
    image: notionImage
  },
  {
    id: 4,
    sender: `The Calendly Team`,
    title: `Use more than one calendar?`,
    starred: false,
    read: false,
    senderEmail: `Calendlymarketing@calendlyteam.com`,
    textContent: `You can connect multiple calendars to your Calendly account. This way, you can manage all your events in one place and avoid double bookings. To add another calendar, go to your account settings and select "Calendar Connections". From there, you can connect additional calendars from Google, Outlook, Office 365, or iCloud.`,
    image: calendlyImage
  },
  {
    id: 5,
    sender: `Patrick`,
    title: `Updated invitation: Coding chat with Nico`,
    starred: true,
    read: false,
    senderEmail: `Patrick123@gmail.com`,
    textContent: `Hey Nico, just wanted to let you know that I've updated the invitation for our coding chat. I've added a Zoom link and changed the time to 3 PM. Let me know if that works for you! Looking forward to catching up and coding together.`,
    image: zoomjoinImage
  }
]
