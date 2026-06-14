import worksJson from '~/assets/json/works.json'
import contactJson from '~/assets/json/contact.json'
import awardJson from '~/assets/json/award.json'

export const state = () => ({
  projectData: {},
  contactData: {},
  pickupData: {},
  awardData: {},
  awardDataLength: {},
});

export const actions = {
  nuxtServerInit({ commit }) {
    const pickupData = worksJson.filter((v) => v.pickup.pickupFlag)

    let awwwwardsLength = 0
    let cssdesignawardsLength = 0
    let csswinnerLength = 0

    awardJson.forEach((v) => {
      if (v.group === 'AWWWARDS') {
        awwwwardsLength++
      } else if (v.group === 'CSS DESIGN AWARDS') {
        cssdesignawardsLength++
      } else if (v.group === 'CSS WINNER') {
        csswinnerLength++
      }
    })

    const awardDataLength = {
      awwwwardsTotalLength: awwwwardsLength,
      cssdesignawardsTotalLength: cssdesignawardsLength,
      csswinnerTotalLength: csswinnerLength,
    }

    commit('getProjectData', worksJson)
    commit('getContactData', contactJson)
    commit('getPickupData', pickupData)
    commit('getAwardData', awardJson)
    commit('getAwardDataLength', awardDataLength)
  }
}

export const mutations = {
  getProjectData(state, data) {
    state.projectData = data
  },
  getContactData(state, data) {
    state.contactData = data
  },
  getPickupData(state, data) {
    state.pickupData = data
  },
  getAwardData(state, data) {
    state.awardData = data
  },
  getAwardDataLength(state, data) {
    state.awardDataLength = data
  },
}

export const getters = {
  projectData(state) {
    return state.projectData;
  },
  contactData(state) {
    return state.contactData;
  },
  pickupData(state) {
    return state.pickupData;
  },
  awardData(state) {
    return state.awardData;
  },
  awardDataLength(state) {
    return state.awardDataLength;
  },
};
