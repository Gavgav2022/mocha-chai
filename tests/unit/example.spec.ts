import { expect } from 'chai'
import { shallowMount } from '@vue/test-utils'
import Test from '@/components/Test.vue'

describe('Test.vue', () => {
  // Тест 1: Проверка, что пропс msg рендерится корректно
  it('renders props.msg when passed', () => {
    const msg = 'new message'
    const wrapper = shallowMount(Test, {
      props: { msg }
    })
    expect(wrapper.text()).to.include(msg)
  })

  // Тест 2: Проверка, что по умолчанию текст не содержит переданное значение msg
  it('does not render a default message when msg is not passed', () => {
    const wrapper = shallowMount(Test)
    expect(wrapper.text()).to.not.include('new message') // Если msg не передан, не должно быть 'new message'
  })

  // Тест 3: Проверка наличия ссылок на Vue CLI плагины
  it('contains link to vue-cli documentation', () => {
    const wrapper = shallowMount(Test)
    const link = wrapper.find('a[href="https://cli.vuejs.org"]')
    expect(link.exists()).to.be.true
    expect(link.attributes('href')).to.equal('https://cli.vuejs.org')
  })
})
