import urllib.request

redirect_urls = [
    # Gold ring
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFVRBqrEL-v9Eua0Lfkm87JMmeeFWAmawNlzUc6067OHUjg8RfJCA42hovMkGqgLzunpKc7qJQ52tdxM-fs8sWWwtsJrRbR8LYZV6hcpHyS-qK2-r9pAZEbYTqnEWKiS8bFwtgE7qjLRHOZAnVchCqebf4NbzmDIwgZZ8Y=',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGDTDxByfvDbVSB4bdSh3rRgQUR1rr5M9r7Pfknbzhs_N8ZnmSb6BDjgDLTFOSWN1wY7sYf_utWVkLzGj0DDBV3nhLSKEE2qeXM8gXcg6sUEjkn5w9c5gP2luJPnok_fPWIuSV3i73_pL7zumeuDWhLrlfij_Tozo6Pm19Zl-YLH4FnBiib-c0xozDQ',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHqY75-Wbxp5aFHNRLWK03_I3o93hEdMXEskUONlvJN9pyFPnk4ziUJRM1p7dQ8W_mXNHzaofB5NqgN1fhe_GwRZOSY-2CZaYfkboEM-8gcurJFE_JyDLR5wfxMGSdaOOhNVtYNIN4Wca_mIGNeJENYkmhsHyZNkGTNzlc3xkqmoGKAeT0=',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF7QlNLBYw1SmEuSE0GNSny8wiMRCZrfcq-f6ty5tDnPP9ljorcvXzVVaw5vOG70fVZmCK7RYoxOac6A_amq6uC_wu_-et3RgUOD4jkI4IkulPvRNh4qHVVOZ41vnARZq5jL3ltlFopI2NXdZqsv4Wt0MQd8OISizKcMe7DkYrAkwOxlYw=',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGaTw3dKb_TsLbBuBgpnLAvHqZeRxeeXsL6oUW7vIyPlPNvG3mncCq02rl3Agq07wwk-Ge1dCpcLL781GxLsVZq_HOQ4gvVK2jfQK0EsvpemeRJcjmnUcV-7ikKeHVF2_kupejqZT6jyBkMv7AccoZXaSko962xibWPoBCS4-op',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHuJI7-zsiZld5_rX5KZMqx-TXZj00qH4DTGtprT3PlezWHKp7W4T7cJsR0DDVNNcVlIJkXDiLEuUT-fHkB0wSRqkIpJB7_7lSaDbsYaKm-yTeNKq6yRJ1hRVDd8RdkBEeP6PdFnbWxbsM5ERshoxQGWYLi8GODyLYahNMFaWhkqYebVt_qGOkzMvVTpw==',
    # Gold necklace
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGuDF_9lI84Hhti9Z6w9RsnogabM7vB-8hE0UlX-LicGbG2TjkG3QSB4O1m4ijl6aWdgOIpW7uJVc8V9TgJWTU2pL-PlkxqbTEMJzsN1FwxwkZEYyG0LKqD0h5YNRAE_NLNNMrDvLjGHcHm1lxDBaXXhX8-OLQenl1yy5GD1fGItJeLswPIsKaJYQImOoFUyUb-zg==',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFFoiytaInT7il9oQwJX-C9ryaUleTCm_hISjCr7XdY3YjZE4YLH0yN-nVA9lijhFAtahUpR1bl3t76ocoi3gJhCLIpFCSZ4wevDZNwRu688nXMsE54OaMZ7W_blsb_zmvE2Eqfi_S1-m0rvdlQZfwPi5OaDn4BfWjQA2FyoGPg2WXLv9mSVMM73T1Uog==',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQERqBz6RENNGYgYaCLhh3OJG4yuGrt8ln3k5Feb6KJwnjKqTjREmqTQpfWGe401D4xgtQhBtytpMfpG05zKDWqgaBWOzaELtzO-4d1gOhyg0u-X-cUrcyUN1Cp6p2q3_ne_o8CiFDC22IxBhSMk8B2Z_LTuMVRK_vOJiT2_EdVWJbSjKb-nNFSB5dUenix0jEzxzLD2t7A=',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGo1g5Fux7Gvcf_-PQkk_P60uNc02A0i0yCcjEBz0qI1mdcHuYcY1rN5AnHTx1VVBWVRxQhI2cHMjns9RtAN0Tj0LPZizoLYNGnTnbF94MoZCZOpBAliqEqm4F6LkkHMSkA82F0RlPT4AceoMhW5UVulqaEQex54jc5wX8Uhxfo',
    # Gold bangles
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQELi-QExsTCNv_dDaT7LAa1JilyTjKqY6tIJvLZB1MyAOqx8ADnknfv0CEfSNlw97hAdnysTDymjVMpsbn-iKrxVWkPR3VLGZE2C7LoJieQNLGiXy4P5SSPuxin7yhgV2yd-BM91Ddbnc7LnWcBXMsXIZgAcz8yZ48tCCDjrXq_FDVD4QtwQutWceDDaRkL4Fc=',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQERZWwteB9Nrl1J0fmriAeq8RgWgqn2Ift2RNDfqlYm_4fcG_OYHjMKS8P9lt_f7-xoevd4qAp1_-JlpVfkcNnhOIgNVPBvYd9trYbJUmcG3DEV5Pn-B4MYXsRoRz5i7DCCybIK5qf4RZ_C2G0XikZytqAgelN44jmcDltZ5PLvubq8NynA2ntohiJMsloHB1FleRn',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEtbA4F6VkdNPmwl6ZXiUcgu0K0U66KkFkZcqg5UQfAvSZS3IoFk5r6lgn2uyoxkjW1b1aL5yaJSGVsPdirEbBo-OmGYiUhA7XzBAVTE_3IZY2asPY0mDjq03D0q3x8u2akAHQd6uOjh6dBiQ9qHquhCHBbTXEzml5Nzs88_Nx9tmpDS8FJsnQ=',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGjkdV8otjj5fwNhW_e8KsJSuK5HrQvXsD6f0VGvYlYdwSlTCdO4tfFIWzJ120LYJy8c7FFLHbtk7nPDOrfyhI-8Sfaw5aIaLXHBQfcxIGQB42uhVkbRb2soTVpEAsMCo1Adeg3YD9Hl4tLwI0_U3aHH7fSGYzzkS0SZ1WLy2mJ8R29nenDQGzP5Ltv7Q7K'
]

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        print(f"Target: {newurl}")
        return None

opener = urllib.request.build_opener(NoRedirect)

for i, u in enumerate(redirect_urls):
    req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        opener.open(req)
    except Exception as e:
        pass
