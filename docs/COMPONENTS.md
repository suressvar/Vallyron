# Components

| Component   | Responsibility                                                                            |
| ----------- | ----------------------------------------------------------------------------------------- |
| Header      | Active route, mobile toggle, disclosures, Escape, outside focus and history cleanup       |
| Footer      | Grouped links, contact invitation and location                                            |
| Intro       | Page heading and introductory copy                                                        |
| Section     | Section heading, optional anchor and content                                              |
| Rows        | Repeated named entries with optional descriptions and links                               |
| Action      | Link with shared styling and project enquiry default                                      |
| Closing     | Final invitation and destination                                                          |
| EnquiryForm | Topic defaults, labelled fields, consent, validation, sending, errors and acknowledgement |

Intro through Closing share src/components/Structure.tsx. Keep status messages in the live region and move focus to the first invalid field. Use links for navigation and buttons for actions.
