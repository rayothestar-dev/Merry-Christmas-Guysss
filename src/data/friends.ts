export interface FriendRoom {
  id: string;
  name: string;
  color: string;
  effect: string;
  hint: string;
  ribbon: string;
  salt: string;
  box: string;
  keepPrincess?: boolean;
  crownedFlower?: boolean;
  updatedMessage?: {
    letter: string[];
    sign: string;
  };
  fixPinkPrincess?: boolean;
  overrideSign?: string;
}

export const USUAL_HINT =
  "This room is locked. Your passcode is your birthday: day then month, four numbers. For 5 March, type 0503.";

export const FRIENDS: FriendRoom[] = [
  {
    "id": "bolu",
    "name": "Bolu",
    "color": "#141414",
    "effect": "glitter",
    "hint": "This room is locked. Hint: text me",
    "ribbon": "#d5d8df",
    "salt": "IfhHvlDWXfyCpqmF9WtWQg==",
    "box": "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"
  },
  {
    "id": "jaleesa",
    "name": "Jaleesa",
    "color": "#4a2c31",
    "effect": "choco",
    "hint": "This room is locked. Hint: the name your mummy friend gave you.",
    "ribbon": "#e79bb2",
    "keepPrincess": true,
    "salt": "nBzTqkXcyy0Ys9TV2I7Yog==",
    "box": "F7hJfyFn6dL+RrTzaymmEjnoqb3RsaqIRnp0RZi/Ob6YdxyImuGneLxfqp793h7UH7REgAuojYBDelnyEKoLtg84oBnhR/UI84HbUf+zf9Ewa28wUp2Mh1ICO0AB2iIRWdxsrmJQBnptPD51DtjcZimJ91cmK49vcYxh4N3qZ7FT9Psf1f88QLESjCkXSvrGx1jQDbzXoKNDsOILbL5rACKU5tCpaQLmtxNtkxkR8tWEbjtyMQihWFyDj2nddD1yvM273TDncfROusTfrRhsM2XFJ0FAptPjtZ7eSSjFxIZwJPwfLTdqWApy8CTcGpvxIT9hBPLrh2oDbRjzUYsM8Kpu7wDt4NNV21mlLz8RPm92cPxPF35GIkF5cLcF9/n4WlkpA5ixAAQZYl6H6HBHlfg/HwfI95ADv3YzTere61ViEh2ng4v4UgovrUJs4BjdF2nhMJOwDyQb0Y6OsprA+jXJATVN3ZzaAvIKR7DnT0/UYSWySz6/e6cjtpZRD+yzsRptVgJqiGDLPy/oIrnWN/9BO1M1jDoiBO3Bx7mDNsc2d5RzmvwdbLvY0mCIXbRqNGfOoxNwm9a/JKTub2j3DUrayxfbTm/ylayVv+4fVanKXxSQMWXu7Sit9Jiytpxb7vcmpRUbqq+udiicT3HmMrvXJrKbJ8pUJwCFPESdJKQKuUc/w1VGd2VT7Q86ptYce1iuKIigPQMAtejQrN6vz8wSQcO4GrRRrJ7xcx+LQlC0fEC75Gblm7YC9llYUeJjgmICSgHMbip4jOKbnBPW/VYP4fvVwj8sCshEGuhLmbKlQLQofnCeImers/fbQlhGOOh47qfe3IMJTgHio97qO+Eh53Tg/z7fcdIuIccJDQuLOezvaEAnEcfLZRZHP175uUKIHliJByif9uYBNqkHHkYlWXT7PBeUef33QgafXa22MddtRM5YuJbZ/NV38uFoGGPbWhpPcongZZfkL+Y1Tal6Tb5GV0qNh/bdS7UBsE87omM3fGJy5js+nyV/EIlIk8jTYUOwB5Noi33dJUt0aqEx9mznpo6PxamUm7lZwK6HhObjoiw1/xwQLEO7FyVr7t2B1elozFpl5I4d+nk4xB4QisXr7Iz2lWjnWV5IMPNY5JZ0CYAgBWNZw6nqXgxCQA7Uqg4ez6CjS+pknuTKu9ONspk8D3UF"
  },
  {
    "id": "mimi",
    "name": "Mimi",
    "color": "#141414",
    "effect": "gothic",
    "hint": "This room is locked. Hint: the name your ex calls you.",
    "ribbon": "#b01c33",
    "salt": "TkUj4Px32ChHQ955GslAZw==",
    "box": "byT8IKN4aBaUDiRO5ifV0j8FJ43aQs0zf2AWsFXFC9BrFf2c+VF9wfXf2Xx2rf9ORpjSQY1DjC3Tgqv2r7zx+M9K9BySYIQeJ3YO9XMDZdnAIm/4Bdji8atLZiIS10X1LNsGv0udcwgJIYVKj2LnfSZgbzMrYyz8/KkBBmNyJ5z988ZXrAO4UjuHQOQiEd63SKKRVZenDaQPO3wn6Wq9ubPALDE0kljdk6XzLOHKrwCVFldDf0ITAZP5l0YPVcSGqdTSTed+eKQ8jTLSzA8WskjwEhqk9r8yRfHLfZCdpAyeY+xBuMbYJgsD+3jQPbBriLZ6AMa4tczzbQhp78lYKVnqretTP15QNdnPNvpviu+MZV922kX7rg7noTzuV7YGfXC0+95DgORXMZAFHUvU4Af9Rf+CDnW1zMxx6Et18GfMT2Xsg5iOiE6OeT6Ii43eRbh+g2QCXymzkbpuwjHCKABcE2Dp82cpTRd1PNzZ0p3xCy1R/ke/50K429noxjjVEKCgKiTqTPyBYEbSCY6NeqRvRl+886eVGQ092ZT4qMU1fvRMUwOHbN/K9zaaSnnqzwlG8iTuxX25D5f3y7qm/kAOq7NeviA0GPMcA9LnJkEzs8NJKuj/6w+0YViQ5csYIAetRM5E/0gSm1ct9vyUzKYBdo5F5IqM8MRYjexo2iViX8PSxWnPjsX2SlIaWSvdCMPEJaQTldTU6oTpBsRLBuNWJwPlrNY3PyewM8bgSBHT2g9oQmJkYTh1U7BlT4h20ZrcagTi3NFYGhfgDA20Y6PIuPA70LOeKH62zOq/Wm3oO/L9DOJcNof+7xmRrV2PD1hS4zBdpW6l0i8VTbvz1BWpYKPYrZP4g16cLiWgk7NA8VZtvu2UTDBJiviSF8SdMEYgZhkOrA/KckKQqXytsOCPsVF3D8wPlcypTVRVJejTIOvjRzIGAunDMSFdES5vofDYvhrPTCoPdUp0xFirzvAeTPvOd61b+WpWJmdXj9MlKE8aZ2gdhbXS7gMsY2vqa2o6L6fEvYkIO9nDNdajm30O6GaUp9KQdtgg5+LFnAsF3Mm1mu/ncXwPufl+Zz+WCgBJDEWrLgT9sR6xhUfX3+nA9IH9dICjQeBk7vP1lo+OKIuN910IhJ1B1wCC8BznT34FnbxQPRXbr5LbTgNY2F0vryyaLi10A8InpRM4hr30DY7RtbU47Gs9w66N7uqrnwyu6gEnfJUbi6PDNTkuwBZRyip8iCMXj/os2Glq8owkYi4BAZWxDHbKPwJYzWZm2qcAZqI/nippuCsCOnLo4+jK/OQTAZAO3dgIWLSWrXKTvaitjD6w7GNmpA112ZHI"
  },
  {
    "id": "rhoda",
    "name": "Rhoda",
    "color": "#5585c4",
    "effect": "cute",
    "hint": "This room is locked. Your passcode is your sister's name, all in small letters.",
    "ribbon": "#ffb3d4",
    "salt": "MWjkpAnUSyO9EGXSX5RwRA==",
    "box": "PjIhob3+zeluvlW5xHWyygvJuxJwY+hL1C1O2iCNKTTjKbx3cxrGrCnOnaZSjJ8Z9Lx1FB2mAT9ztoWgT4dISXoDg3eRXn9Tde603sHGkVPj4C2occfecyNZqsLXugqQS+8ZZ/lUtNeyYdeUCawQpwbX0xlP1M/nWrupBUeGObWstMAXz8xlhb++10vnRJ5QfJRi+B43kH6hvRlzO6dPK9PwGhLAJf3Yq2zisj5dvp3pGJ6F+jsGM8DGiPh4/ACaCLURkxXtJ5uazu7KymCVKvB44CPO8KcZjpqyqgu2bKaftpmluM3DqqwwzdBgFeVD3ykNdbKkXOfq3TOzvTKXUGOVnrYpkv1gYYT4+iEcyVXbuftUJALbeLqPeAEtc5+0UAu6AAWlt4LFRy0+9hzpumzxhYdtKq2bufFwe3qOdYPsShoo80AqPeBpAeKdHhl8eUPI771r2Jo1lqDjEaZFCUd6pbFj0S6zCDtnI0IhiZS1z+Ef9kPKB+9JjNd485L+BEopJqDvIl9oPg4kWHnkKW098YZiIIrrU14P3VyF/ZRxX52YrVjZaCnB6L25ueroddFrjrW3LWmTB/P2Q2g1JDvzfpIw1orgvjRQXKBhoBUiIS4vQRVQZGyEAMZ6dW0GLEHcfotinVIRoCchRGj/fw7mxT97Ii/PQ4XFQjHcFmLvPtFfgxvQYjBIhaZFFGB63nNbCK8ttsIMDJNoPonVwnREDDHyarnGvN22XW46dNgcd31TjTXKISBvECNHlcUqAoIuR6EDNgCtiT5GYf0VT+MVan4qp4MGGGcRgRUUAo60LOWXfbJY1Zt7uUrDTFVIO0ljbPYFRmlYkBdGc+3QJQ57NHPxgVVKJt0nyeg6iXTvtl9vrcBL7k1nXWK+ovnFXsT0wPEfSGsML4Iv0ZF+CxNu25rJuDbesq5ugUWOfQgL9QbmO1+/p8t5vytMFo7ye0dn1F2wuvbCjgw34n243U/DIzKGKFeSq2mAnhUdnd/HxKWh1M6NSjqIuCMTD4++VX52XfdvzwFtZZTUm+NN10NYIUR0a0U/eylVYYeCcXdIBuWKk/WuKH9dIXHZ/OorAaHrswgQ1i6WAmr4R3ihERHbKM+LKrMAewZr0j7Qwp+fW1ZxnND5kiJZoiE+H/PDxsVakgr2OK+A9Y7n8e+nx4ZGL0+zqKK+Jxj+tBKAkcuEVBkFUWteGFLTQEsuVq08CvQBmMEy7l6fzOu6K6uX3yqpzhmsy7pe1S/LTSqg3219Gs7Y74KaClI7kYZbZHxEud8Y6sxRwE5dBy05yYolDRc3t30vpGMvAIqAOISCX+BKi9iH350kYITTeE7p7bMIfVEgHRhCnuVH0ncK/tz+wsIlcCsldvS3flfQD/syClfDur7kGotq1l2FEAn6NQrYMz8Rh8FWREwfJZsx7Oe546RicMrpuAltqYecJDniwi32DTEMom7Hs9AfHXFLXFZN+pS+0CZFHiSap5P8Mblc5GLuGU2JCQ+9RP2w1AimcGK8KigrP2hpIgFTzWfLU1NCzc3tIiB7tFjkJsM8/gbVoqHQFpnnezwcuuKwJBnNBfVOiO/prJvXhKoMzOsahpGqfvRBp5VR9haY49kQnYgIP5hALaqY4Bvi+LrPyFmaGCVN2YTuhAif7hpvyqVmv5ejdLv1kupkMnXGatPH1+Q/qHjLwq7J4ZP/xVG6p379wc5x0iE="
  },
  {
    "id": "ella",
    "name": "Ella",
    "color": "#c2417a",
    "effect": "pink",
    "hint": "This room is locked. Hint: what you saved your babe name with.",
    "ribbon": "#ffe3ef",
    "keepPrincess": true,
    "fixPinkPrincess": true,
    "overrideSign": "With love, your cutie pieeee.",
    "salt": "QRqaXhEaRghVNhyKPizwpQ==",
    "box": "k3gQ+vcKguJ9vZBf9ZyECAJtkL9k+JKtfxyA/VEcj72memUioHxdVLph7PlE+dqCA/czGQN0YEGINt+4Q1oQ4edyHcBYRJyyOtM9M3wT9I2X4905shAuxsykPojKYtSFr8sRM7JkS5XAVOPHfuVwT9uIXuXc0kHgo+1HYwdU/cDhyg/9CetP37AnaPc4GGRAfxYWFQnjsXwo9D/CLtD0TYRkOk/maOhqkyFvilY6wIPITG5zYtO998A7M1kaAMtVtmx7Ot2QQec87o+jYF56nbysMfKGGXfAUHo9RyWup7b3CX/ijzG9YkMjCov0aowawafuywghOCWoC9KXbdRme94VhIVCZQieUjskv9FN8VkfUPdeR2A9S86l5yv7SRsQlFkt70lZ2qr49DBue2NOKPC6rU3kxYQFAAqtI5QsDXO1OkP60tuJ67wfKSmMmcZTEqi7VKiAOqiTdA8kcHNUb9i1xgudrHEPuVelG7a5dLJKau6b5WH8BefQo1bdmVttZyQvrhiErYwoklwSAT+6i7iIEhsaZTVTsH1vPPOTelPcNEdtf9QnTpCnnAO1uRGYAedNTKC8DtCibRDqZ1ZmklV2VKF/qoC7+x3Rps8ZoW4OYZJ0JKTBBBeoyZgUXUD8TCakVWgJOk/+fzOaQtXlRCP2v9oDIiVjLaIJOo3yyVMVkFYp/6ibs2WL+uFAJWZgyqeoiLpamrF/Lpx8mp0SojAD2Q2OajdMP7Inc0Ia2lS7o//rkdt0U041YoZmfGHkWpXEE7TyUWTx2rvb510fgWjZQYPOD9C+CXuYToTiWQyZGDoKBsCVg8FBSMRDrYzQoANVb4MtbrF/11mZwfGdZMCpI2G9/e6q34wzz7L1fnuWVyj/LXvmHtbvU7vsNNqLLQ0J61or2scq/t0+uvGF0V+WPkmmY21ntsEoNd6GIPNg9+8zirbPp269q2S2xrOc+dC8/Km242k19r5N9tdo2nqBw0hbVRzdK7iLbANSiqzbUsNM6+9mDpQpZPshIndmOYBg0TKnHj1+Gijo8zwbDz4MXD0I+9QcEaKlBXHM8aZBple26oBSDACMDUGtfUg6i0cujXNugQ1KyifGqd+wEtmNPXyQHX/6csf0QVsMbdHkH/b0TceAqlxXEeXk/yzbIgCJvmhnSoC/qXLto4bajnMUwCM="
  },
  {
    "id": "sharon",
    "name": "Sharon",
    "color": "#587f9e",
    "effect": "bluebrown",
    "hint": "This room is locked. Hint: your sweet boy.",
    "ribbon": "#dcb591",
    "salt": "k1ydS26jy8OmXffJqNiPzQ==",
    "box": "DHoQxwWL5ERzUTrvctr6ORNrjUOXG9epJbdG2iq1R89z5EVvtGUUr4i58tZr0lJ2zwvarRvOkU5SkMuR8MZcaBnRBw5hIrDDfzkpmJYGAO5YAXdImjpWv7TR+YQNNj5+S49EGuSZvxGni8tPUmwta4zy1h1KY9Bg+/JUUPR4EF0Y616WYQbhIikJMqTcnONC4gmCwjwgETQ7a9KrZWTNcgkLcjinMFKKSgcwr7Z/uuuJAkir8NVy4lcGs7YGAS2QAcU+momWzshsP2yvw5z5kpyQ0opy2XbHOUj2jVuL041+c/jbYo+VyU20m2CMuLHl/P93ESzmm3UNCMP5BtvxhgN2Vlo+vEP3xKS4mteLip5gSl4bQzTAOg7P1tsGGVBxIe/dw+CCMKzTQg8bv5G3gK6snpIviW1xGzqih6DsjSCZtUNTBnGRC3mxY0sCZJwFnaG8XC49RWq8bpSC1ag7RatoV480Re+Hfp90zoBDvpHKbdywajQ5zlBWfTcBuj6t9dMdmefY/4XFjz2Hk8oVPppvQOk+XWsKuhF7OLPuxDyc83chHrVS9V6oO7D4LrZhiQfW+pPOGtGZcBJwse4+g5EU+NpPsKAGD9/YcjAEgeiSgvgZI6WpVQ5+QmTKANcdA+4+qmVLKewMNrL/g/nQdG6jEyvowm8cQquXO4/Ko/u4Xu3wq9/ZJ20R0JaLkU53lvH526QW/Tv0xBnji8meO9Smh0SdSGVmhAKcp7BmMagk5HEiNMuDSyJ7SmSo3G7QI37a1QPm75J7F8oAP1rXV8pHuUcxDolK57gbC0wK8T8jJfKPRhSopHfgnQvTqgfX6xZz3k5uszaWU8JVUHTYEIQ="
  },
  {
    "id": "iremide",
    "name": "Iremide",
    "color": "#6a3fa0",
    "effect": "purple",
    "hint": "This room is locked. Hint: it is Ire and four other letters.",
    "ribbon": "#dcbcff",
    "salt": "SdSbLH72Dle8gbaZiOklYA==",
    "box": "WfSzSz1XZRCIQsg/dH/519hvNzFCKyRWw5haKRQy5oGS9Ju7ywaB8SMDOvNeOEODhEKBtHqCWZKDNwVEARhrOf4rmspBXq1DKZwtuFdZhqERBrGT/GGOrZ905//X8YWbktxHd5C63f+zb2SjOOBNGEvLpJ29BSwSTx0TeEsbkeq0Ey751fpQs3rwQcuGYlLTExtek7+MbPo9PSKa3D0CRcjyA/V/5NAuOgXtMHAvI0nPxLct2NIKvfZwdWt4N9tWCGdKuazfE47y8p9d4N+p5oGsxtp0Y5UIG2Lgt+soycLKKG0uu2qj6VSYEa9px2V8w5ZNj2mbgZeE40yM+XudVlysRtV9A84hMKWG/Uuqb8ROlsdAfMlhn71irdt4vSoRD7knCS3MkUt0Vt7tDHT6L+lU5aUd01/kY8qnjSQz8CznTqpGYtF+K9c6jF3ghaoRCoKZ8BmxeA8HChj+dcgpw4aR8BPqMHAfrHMtfSA7wQgJj67cU8bwuL+P+FtIxG9Yj3RoSuNiGEMlyZRDopYMDNQrna3Xkb4g8EhgL6o69RnbOqecLrqUZkAXZXromjuRlHAJaNsvKNPjj4cSsc6J44IoModyGy9m9jW3lGeGVNFbBdgbagoS8/zXhEMy3YQuI3bitdSSkKi++20aiaHrKztObXueThsdhN6irNSaV3t6QBBqr0T8oTDDytekCIwaPE2t3UNNmrLdafiD6RbZDBp702A02cxg+PxvQyltDkzciCJbBE5NxiU6i7FQhXTDPabzMHzYnWZCMenq5XmoDQBGzvpxs4nb8Patj0WR4HkSCsLBlmMBFjUjVlzxbWJVk/3R3pQw8+Z1X8u70WtvmIJ0i7jFu9VyWBhRTfrAGoZT8T7E5QjouGLsox+7fmgduOKgM0JleMIPie5Fn+no26sMtaKEbYybcS2dRGrXs6JKguLssGFvvp13mAAtm1C6VpX80ur+NwhCj0cVpCc1Rb8jx1FSR6+UMzNwt52velxRZ0u+oxcteL+TpFMVFve74cmjJUpmGpviF9HKcExqvNq7/6QrWmYEQETaBg7TnTRICiQ+79MLHDwv0uPXWjDXjhUDkFudC9WEbdHrSKY/WiQPUQA1WfSgbSU28SkuwOXHpAqGvam7Ew7S4b2Aput6tQ++84sOAu0qTS4eEbR3W6492OiHWZCQrUj8CxVGXrLuBZ9XLuA3/dljb/Rbe/kOkwx1kJJgolxoN9dOq2mWM9c59KWEF6B0r53Rf6hN+3yBJrkGU5lFRQy/1YuGcaIVBIg3CczFSptYxjgKOvX71KYd7LMEzC4GvetffoNqOU8AgxZiRyDDVoaBozCuQ0PeWwdoOOvkC0JpczMCTj6F+Dv/FNktZceHBUskYuIxUbuZ/IFRyMAgsh7cuUnNhIwXLLjmb0pboEFYXlYvMpdhDu87O+eOQ0/VzBBPFQsVLxKesa0HlzGRx+BoPTMWnnv23w6Dj1h8t0oSnY2/Vb8tY9+OciYmpQBks171Kw=="
  },
  {
    "id": "grace",
    "name": "Grace",
    "color": "#6a3fa0",
    "effect": "purple",
    "hint": "This room is locked. Hint: one special person I always ask after when we call.",
    "ribbon": "#f3d27a",
    "salt": "gHZbcYE8Rl2q8AmSEa5Rkg==",
    "box": "M0CsgPWazzx8XN2SdCfclgQPilY8lagEUivONql3iwx1xAYJICMGLQrcGZ/L9ufKvICHfIZYtNVslGwJ8pumTtbY57+pCw/59PyoGERMhEz+914Hb6LERoPLa41QL+gn+RcPVAh+SPnFwRf6euBw5GKjMaQGKbSH+w/HaSGhq1WRIjf0ZY41vyEtBXXKcD47E1TBCO4iPeIBEbEsBv4aHYWOtW/A+B9b4jedRZkJeZQnhRna1keHY7tCCKobvvFSDs8jnVsAO/eD9Qdq4tZt144GMwDRD6Xsw5dXxk9xzAmRpszALEP1eeibREzugsf1ip0Jgcl+GvQxVeT7g/w+WRo/y1DtKh4sMqU7UVAfgBwOHLu6BXK74GiWSJpNoXT42oCL0mq7X4oqqTOvDAqLEN94rzzKmnmTR9/23oL8um+xYNferB/hQdtHp7YdaqB0iSe2+kCxuknGU7QfbXE52G2vcA7BsbCCxqmKtfinWmyc30T0QVG/EvFYHEQ++zly+S6tlxpf3U9w7gmjUJmTsz9cYFyog52AUz1kumI8MZFpYY1k1LHAvhWRHWYYOwOzakfFtrp3Y18fMLgyB3cqoLwVJfTkTK4sGjJGH95d9QjPTl3aJY4VQ9ziOiSkqg5+QGvfuNsb80t+Q+WR2IDUDAnKsPwrXlZQsYxgVYK3UD3H9Cf6DbwuzrK6wWu9oi/HI1tsGswc3X3NvI0y2I+OoAuieMj4KMk416Q06vWMYsMx35MybdLxJY9mfwCsaPYGPl6H1Q7SG20EkYkWbgIOofGgd+Q9nBrAUn5yqJwnuhpTgf/eKbbq2Z3kC05qjuSwbSBrZDjnZZYLtFrWQneT41b/YZu5bGdWMDJJj/BeeeiKC9ttS2CaVcu8gepnlQS+QPvpZa0s2sxiVJcoMzqmk/KGNTbWLKx4FoB7XiQ66EGtTULARk/vjznMrGPRQVIYvXgFdMCsNoRkiHDXxZIVlY8/YTZh5X9ihFB1AoXqbg8W13MCznEyHNZncd+oc2ZDH3o7si/1LUeMScXn9DD62gPvUT/tYkDyu/F8xs9rJmHSE98cRZ3fKd47mOC5CP6t5s239s8qP/9lgOeyl9CWDLkhDLSG5rQS61haUo3S0NjiYfOtkVBzfOgcQsgQ46C+o9R+vK6IVxWlEs56EvPoSrk5KJ0BR1ffbazfwEFCXMSeXQI7p1kk1m5OIA=="
  },
  {
    "id": "dorcas",
    "name": "Dorcas",
    "color": "#a65b70",
    "effect": "choco",
    "hint": "This room is locked. Hint: her twin.",
    "ribbon": "#f6dfe2",
    "salt": "JSM3wlLdcbAfcVTCpBmmNA==",
    "box": "4WsH5AnsHz1X0BddaWtHQOYuXktDEZVhSF3Dw0aEnCUt1rm+Cx+5PdAHiuG9MyF2gXsg3y+T3i4xTxCE5O/IXSByQhV2yQbpjKEWf7DP33MdgRRJWwb0qgmmh3I2qoRcofsmbwtpskEgW6ungwlOKylM76iLuf6BA2GmswLAcJXSoQPKMvlwZT1zjeSDQ7ppejPpjM3h1R/+gmp25PPL7i8T4RWzK8JFzUcz9+DV9rZ9heGsHlFHKMOXfIgbTXe1x7cSHzTZRS7agXAufFePstLkK+ojBT6XFN+Q4+tyA0FJalU94ExdqafY9MJcC+Kw1rlEThLQbLnU9A6BIx/19/fpHcjsa4n6owqpfiTkeb9ZqMPVfnYNfoicQKSVOl7PjGXXNaTuN7FuQ18siJKUqqsNKrvMXfY8EBcL6KjdbX7+CtqG3HyPp2XVDuLCPEB4BD50+0+qFa/kZcVvHr4b1afQ2gziTRmjlmij/19+DUQ25V39Fral9WKquv18JBKixBdxppvkUBClb5Sa4GJWFgExqk2F5ckU6f/TVQd3/yoUbQP2hmLxhyQCV+xcbRvvJwZP+fkgNUGBxdx08ykwL6SrgtdFRYF34odl4koZlqERljh9i17PqO8e1xtkcEItFQhE1gF21ZoC4KVEJKmJn3WhV5U8/8v1DUuxzjwEeJTIK4NKqp1ic8Hbl9SO8QIyortagsvUJNMh0Zfaqa8jfyNZoaWW+B4uB73T8n3HVbArKc/6e56TYKP/rDaBfi9dp3bBKmg9EC5X/ka+h06BbkkoKThLsRrkLjokA8ZDifF1nuAVJf4NvQUTpnTdeTysIg8JSP5AUUy18V7ZXbu2mPHClI/4t/8PrCgrgCTQeJLBE3Hk62dqYCg3MGxCGYdyEvmfE4dWWHVB/ifFJFR58EH8OkSXebnQUhrDaSThz3NxvEA7cWhVV8sWV3n4EjBS2HhCuvskHCqXTy7k8AxJvVdmt+RUQ5Zb/NldJAKRt/RmsxaRjSHlsBzbZAoLEdMABmWXxbW82HqF0KFfVjEopmDfxRf39EOoEc+Y"
  },
  {
    "id": "lucy",
    "name": "Lucy",
    "color": "#1f5fbf",
    "effect": "bluegold",
    "hint": "This room is locked. Hint: i will tell youuu",
    "ribbon": "#e8bf4f",
    "crownedFlower": true,
    "salt": "Yvbe1xeuFPJc3V91tr1MGQ==",
    "box": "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"
  },
  {
    "id": "spark",
    "name": "Spark",
    "color": "#8b4ee0",
    "effect": "purple",
    "hint": "This room is locked. Hint: your supposed babe.",
    "ribbon": "#f3eaff",
    "salt": "3zsvjvLRNrGcy4S1IAR8lA==",
    "box": "fpf+a6RK+obQKFQjzRT3hIVPJlzJYEmZrIeQKJqSy0Rva8D1OqEDL8Pswd3F04vhZGKfGLpMptEu58cpJtx3hMWoP+U6nc5JOllM0QTF/J4f0bSaPKiGb6Rm3v+vLtAWDHDOFwciPVI9MjHjJ1kIUktq7rhZIkE8t3xlKs7M8jCayYIn275DJ1A+RFrcPHRC7uRMyM83VgckSwNPn23yne6LUD1NNtZUeZbgrdW06QPpZyzjD/RVLBtUF2ZarsDi3DHJ1X2ZSMCc+GZ5YVlYuuywOYRTBdRpJQrAr8t6716eoJE1bW107dpJca5M1f/BtlWb2GDvgTOg2CELdMI0mEOsYyG88v6MCIyVmR7HgeJULnwb02zxFH2zzPrU1J4Ny/dC6JkOiBOswyf9w0AR/IRWcK5pWU0em14HNbkpYukjhlJdirN2FaGDhoUa27KIZcHGMY6CDdFZ+Uk3d+yK2tyxxSOlTp5T/m91cr8n94TohQSkulJER00G6F7MeERIwPSo5+SVE9Q+BPnDNcZRYMW7htcfjrRA1Ka+O53jyFscydgm1I82/I0mL1GqIvld/NNDBzf6hfnNy1UF43lVJkzj+lln8xQI8Q5u31nDBBvQ+orZIvHO2WW4Q2LAC9nT9H3PplHSWHKPcwYr4DPQPMyPtIVOuBrpccxo9ADt+Jidj6uKfEvJhCteRq3RwvJ/hXoU3kEZ5ZUGg/JH/2FI/x0RMDvVL+oWOwZQBeC5qE92mYS6IK8C4eLs181oxES4LrEUHLWXwm21nbwKJnkHfv4NpvgLpE/dQKiyqRvMUxvy0fQDS//dVfQ/7JrulL1WiwRzDmE/3sexMwiDkSIPYuR4X5s7+rZitf5yRHaUFnDAByaWU5oGTGo1cOtPTqEfloUTYURUJJKHews6ChShdjJsSUc/Z1rnHY085AUGT+Gj2SOHc+uYlfxectmQUuS5/G7UKBCIlCGm3P/L+alri6pgBkFkI2gsZTlpPQipAU3gGvl3l0+hKh9NAfkGaLrUK2hIXA60dSq+0VsfdxV+YIx8VdtjebntPvPibhb2ma/gSqendWz/6afJZp7q6KTd7YHjI6AHQtxSDOnizNlpd7L4cAyAkYBtvW0=",
    "keepPrincess": true,
    "updatedMessage": {
      "letter": [
        "Thank you for everything this year. I genuinely appreciate your your presence and all the ways you have shown up for me especially when i was gooing through a lot..chaii!",
        "Thank you for being part of my birthday surprise.",
        "May you finally be free from this yeye school. May money, favour, meaningful connections and life-changing opportunities locate you. May you never lack, and may every good thing you are working towards come to pass.",
        "May 2027 bring you good health, peace of mind, joy, growth answered prayers & maybe you settle with your babeeee. May you keep rising and make yourselfffproudddddd. Amen.",
        "Merry Christmas and Happy New Year in advance!"
      ],
      "sign": "With Love, your princess"
    }
  },
  {
    "id": "ola",
    "name": "Ola",
    "color": "#3a86ff",
    "effect": "skyblue",
    "hint": "This room is locked. Hint: my Tg password",
    "ribbon": "#cfeaff",
    "salt": "IaDuAvfpyuuA/9NqViFp1A==",
    "box": "rGJa5uhY5Dyyh6SeM1HisphQPe8jTmNzz5c4foDjKqmjlu5smju85zCYB44IEthMQZa9VInpnkJZ6LpupKVuNgUoAbsZJkyqSKnn/57p7go7Xz4/+xOdf+ZoNYsDsWqOt+TRFCGiJQ1AT94bM8hvDhzvoUQavjsfz8WhNAi/D2+KpQrJGenymj6J2LWIa/AsyOFWz9L59n3Aab1l/TGUkSS000F9lQGJ8Dljn/7cTuCFYTheN8UVkuPRV7PMLJt2wfWw3mpDw4xq114agXazDX2F24RYDelyuf0y1c1cDHjVys9fLrnM6UXYnyvYEiK+tCjCSn0ql/onb/eYv7YHcNCq8zKWn0PsIXdoUz/vI6qzB3Drotiy+cLFWgdBQ9DimUGtBlwRu6ItTvkXJVVdLmCvPQjCMBnifRsK9w5qjRMvJ6wIECtQZFR38CEjBXsNAhu1YQzzZF8TaMfDuBYFlgszrftk87ESetN1oLlZTxAO0RnnqaEP5A8IZOVeCTCp/1/Y2aBwOHmzwh7AK8bJe0u9H7w4/hX+HsyRGEwkD7sOKqfVVCZcWxQt6iwt+My5GqzdBhqq8cvPZsQkBvx04OXGxhtP4VSOQuWs8qIoMR42rSVwRTN3zdkuIwUgR085NcDSk8mcAkxPp5H0M3YQhN1cUObiKJmr7WoHaqbCoObFStGvIpV5dgoXnZlAXxqq91TPEYnjCiqs+yYU5+K6EQiG68NY+MLhGk/GyZUNv5ea2u0gIPKKrzxs/6kGmBR/S0VBhaj+K8TRjIAI5dwfQX3PSZS5rTIpmRLdT+f0kUuNElLcggJtMbkt/V//fIjcwp0z5aZDpy1rY+lsX/1976T4ClII6lWC7+vRO7j+MIopyYpIFuQpPf/w8XnVqw4l3c/Ibs6vNSeQOFjEdtrTQ7aVwNWb0KdR5E3DCp62f7WMSQM="
  }
];
