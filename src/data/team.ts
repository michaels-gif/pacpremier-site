// Team members. These move to Sanity when Sanity is wired up.

export interface Member {
  name: string;
  title: string;
  photo: string;
  /** Short line used on the For Advisors page */
  short?: string;
  /** Full bio used on the About Us page */
  bio?: string;
}

export const erik: Member = {
  name: 'Erik Motsenbocker',
  title: 'Founder',
  photo: '/images/erik_avatar.jpg',
  short: 'Founded the firm in 2016 and oversees our advisory operations and carrier relationships.',
  bio: 'Erik founded Pacific Premier in 2016 and oversees our advisory operations and our relationships with the insurance companies. He chairs the Entrepreneurs’ Organization Accelerator program in San Diego, serves on the finance committee for the Independent Insurance Agents & Brokers of California and is a longtime ProVisors member. Away from work, he’s at the beach, on long nature walks, spending time with family or traveling to his favorite places in California.',
};

export const brian: Member = {
  name: 'Brian Grant',
  title: 'Senior Risk Advisor',
  photo: '/images/av_brian_C.jpg',
  short: 'Leads our commercial work: apartment buildings, commercial property and the businesses built on them.',
  bio: 'Brian is a partner in Pacific Premier and leads our commercial work. He spent years with a nationally recognized insurance brand, then ran his own agency before coming to Pacific Premier. His clients own apartment buildings, commercial property and the businesses built on them. Away from work, he plays in a softball league and shows up for whatever his family is into.',
};

export const todd: Member = {
  name: 'Todd Cooker',
  title: 'Senior Risk Advisor',
  photo: '/images/av_todd_C.jpg',
  short: 'Leads our private client work: homes, second homes, vacation rentals, collections and umbrellas.',
  bio: 'Todd leads our private client work: primary homes, second homes, vacation rentals, collections and personal umbrellas. He started his insurance career in the mailroom and worked his way up to Senior Risk Advisor. Away from work, he takes the camper out with his family on long camping trips and has seen a lot of national parks along the way.',
};

export const ryan: Member = {
  name: 'Ryan Reasor',
  title: 'Chief Operating Officer',
  photo: '/images/av_ryan_C.jpg',
  bio: 'Ryan runs the team behind our advisors: the Account Managers and Account Coordinators who keep renewals, changes and certificates moving, and the systems they work in. Away from work, he’ll try anything he hasn’t done before, whether that’s a play, a new restaurant or a trip somewhere new.',
};

export const stephen: Member = { name: 'Stephen Baxter', title: 'Associate Risk Advisor', photo: '/images/av_stephen_C.jpg' };
export const michael: Member = { name: 'Michael Francis', title: 'Account Manager', photo: '/images/av_michael_C.jpg' };
export const katelin: Member = { name: 'Katelin Dubar', title: 'Account Manager', photo: '/images/av_katelin_C.jpg' };
export const shannon: Member = { name: 'Shannon Peters', title: 'Account Manager', photo: '/images/av_shannon_C.jpg' };

export const leaders = [erik, brian, todd, ryan];
export const moreTeam = [stephen, michael, katelin, shannon];
