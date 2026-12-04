import flushPromises from 'flush-promises'
import MySqlContractsForm from '@/components/licenses/contracts/MySQL/MySqlContractsForm.vue'

describe('MySqlContractsForm.vue', () => {
  it.each([
    ['HOST', ['host-01'], ['cluster-01'], ['host-01'], []],
    ['CLUSTER', ['host-01'], ['cluster-01'], [], ['cluster-01']],
  ])(
    'normalizes associations for a %s contract',
    async (type, hosts, clusters, expectedHosts, expectedClusters) => {
      const mysqlContractsActions = jest.fn().mockResolvedValue()
      const context = {
        mysqlForm: {
          type,
          licenseTypeID: 'MYSQL-01 - MySQL Enterprise',
          numberOfLicenses: '2',
          contractID: '12345',
          hosts,
          clusters,
          location: 'All',
        },
        mysqlContractsActions,
        sussessToastMsg: jest.fn(),
      }

      MySqlContractsForm.methods.createUpdateContract.call(context)
      await flushPromises()

      expect(mysqlContractsActions).toHaveBeenCalledWith({
        action: 'post',
        body: expect.objectContaining({
          type,
          licenseTypeID: 'MYSQL-01',
          numberOfLicenses: 2,
          hosts: expectedHosts,
          clusters: expectedClusters,
          location: '',
        }),
      })
    }
  )
})
