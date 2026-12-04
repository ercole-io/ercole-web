import Header from '@/components/Header.vue'
import { createLocalVue, shallowMount } from '@vue/test-utils'
import Vue from 'vue'
import Vuex from 'vuex'

const BDropdown = {
  name: 'BDropdown',
  props: {
    ariaRole: String,
  },
  template: '<div :role="ariaRole"><slot name="trigger" /><slot /></div>',
}

const BDropdownItem = {
  name: 'BDropdownItem',
  props: {
    ariaRole: String,
  },
  template: '<a :role="ariaRole" @click="$emit(\'click\')"><slot /></a>',
}

Vue.config.ignoredElements = [
  'b-navbar',
  'b-navbar-item',
  'b-navbar-dropdown',
  'b-select',
  'b-icon',
  'b-dropdown-item',
  'b-dropdown',
]

const localVue = createLocalVue()
localVue.use(Vuex)

const actions = {
  logout: jest.fn().mockName('logout'),
}
const store = new Vuex.Store({
  actions,
  getters: {
    isAdmin: () => true,
    getProvider: () => 'basic',
    getUserRole: () => 'admin',
    getUsername: () => 'admin',
  },
})

const $t = () => {}

describe('Header.vue', () => {
  const mountHeader = () =>
    shallowMount(Header, {
      store,
      localVue,
      mocks: { $t },
      stubs: {
        'b-dropdown': BDropdown,
        'b-dropdown-item': BDropdownItem,
      },
    })

  it('provides ARIA roles through Buefy component props', () => {
    const wrapper = mountHeader()
    const dropdown = wrapper.findComponent(BDropdown)
    const menuItems = wrapper.findAllComponents(BDropdownItem)

    expect(dropdown.props('ariaRole')).toBe('menu')
    expect(dropdown.attributes('role')).toBe('menu')
    expect(menuItems.wrappers.map((item) => item.props('ariaRole'))).toEqual([
      undefined,
      'menuitem',
      'menuitem',
      'menuitem',
      'menuitem',
      undefined,
      undefined,
    ])
  })

  it('will dispatch logout action when click logout button', async () => {
    const wrapper = mountHeader()

    wrapper.find('[data-logout-button]').trigger('click')

    await wrapper.vm.$nextTick()

    expect(actions.logout).toHaveBeenCalled()
  })
})
