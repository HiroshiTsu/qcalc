# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,449、ページの関数の一番上の関数 1,859、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25308 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33894 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32889 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26751 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6025 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34819 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30494 | 257 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25052 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28218 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15319 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27424 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37754 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18757 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24137 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10035 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21441 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35979 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23130 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22213 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18980 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12674 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23929 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32482 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28665 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19544 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35670 | 146 | tools | 0480-tools-1.js |
| revShells | 18236 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18500 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5323 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16048 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12845 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2950 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1962 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1783 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11864 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1969 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2483 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28846 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9152 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28989 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32761 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1966 | 64 | 2 | keepLine, releaseKept |
| histSel | 1943 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1971 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 14050 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1945 | 5 | 2 | memAdd, memOp |
| backupTip | 39972 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1943 | 4 | 2 | closeNews, showNews |
| fromBand | 1972 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5947 | 4 | 2 | commit, commitWork |
| stopping | 5947 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40037 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1971 | 2 | 2 | liveCell, liveCellOff |
| refitT | 971 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1057 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3764 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5947 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13360 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14050 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38655 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39277 | 1 | 2 | fileSaved, saveText |
| S | 1020 | 80 | 1 | openSettings |
| NF | 1089 | 46 | 1 | applyNumFmt |
| commaMode | 1089 | 32 | 1 | applyNumFmt |
| engineReady | 3764 | 13 | 1 | tryEngine |
| ansNos | 1801 | 10 | 1 | setAnsNos |
| PRO | 1341 | 6 | 1 | proChanged |
| dualKeys | 2483 | 6 | 1 | applyDualKeys |
| rpnKeys | 2436 | 5 | 1 | buildKeypad |
| digitsSeen | 29903 | 4 | 1 | digitsMark |
| histQuery | 1943 | 3 | 1 | closeHistSearch |
| liveRes | 1970 | 3 | 1 | showPreview |
| histReveal | 1975 | 3 | 1 | revealHistLine |
| histTouching | 1985 | 3 | 1 | histTouchEnd |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 38167 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2597 | 2 | 1 | progBand |
| rpnEl | 2797 | 2 | 1 | rpnPaint |
| previewTimer | 3764 | 2 | 1 | exprChanged |
| busyTimer | 5947 | 2 | 1 | commitWork |
| flashTimer | 6318 | 2 | 1 | flashRecorded |
| iRad | 16463 | 2 | 1 | computeCurveSolid |
| engineError | 38167 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 971 | 1 | 1 | applyTextSize |
| tapRef | 1969 | 1 | 1 | insertResult |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| placeToast | 355 | 7 | — | 0020-helpers.js |
| toast | 366 | 11 | toastAt, toastTimer | 0020-helpers.js |
| heldNote | 399 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 404 | 7 | toastTimer | 0020-helpers.js |
| copyText | 413 | 4 | — | 0020-helpers.js |
| openUrl | 417 | 4 | — | 0020-helpers.js |
| manualLang | 431 | 1 | — | 0020-helpers.js |
| manualUrl | 432 | 1 | — | 0020-helpers.js |
| manualPdf | 433 | 1 | — | 0020-helpers.js |
| loadManual | 434 | 11 | — | 0020-helpers.js |
| openManualWeb | 446 | 4 | — | 0020-helpers.js |
| openManual | 451 | 13 | — | 0020-helpers.js |
| toolNorm | 466 | 1 | — | 0020-helpers.js |
| renderManual | 467 | 35 | — | 0020-helpers.js |
| manualGo | 502 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 560 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 615 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 949 | 1 | — | 0040-settings.js |
| clampText | 950 | 1 | — | 0040-settings.js |
| textFactor | 951 | 1 | — | 0040-settings.js |
| textScale | 952 | 1 | — | 0040-settings.js |
| histScale | 953 | 1 | — | 0040-settings.js |
| wrapMode | 961 | 1 | — | 0040-settings.js |
| wrapChars | 962 | 1 | — | 0040-settings.js |
| applyWrap | 963 | 5 | — | 0040-settings.js |
| applyTextSize | 972 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 988 | 5 | refitT | 0040-settings.js |
| setTextFactor | 995 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1071 | 4 | — | 0050-number-format.js |
| localeFormat | 1078 | 11 | — | 0050-number-format.js |
| groupLike | 1096 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1111 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1153 | 14 | — | 0050-number-format.js |
| isDigit | 1167 | 1 | — | 0050-number-format.js |
| dotInComma | 1169 | 1 | — | 0050-number-format.js |
| ungroupDots | 1175 | 5 | — | 0050-number-format.js |
| unApart | 1183 | 1 | — | 0050-number-format.js |
| toInternal | 1184 | 12 | — | 0050-number-format.js |
| basedPoint | 1197 | 1 | — | 0050-number-format.js |
| toDisplay | 1202 | 1 | — | 0050-number-format.js |
| answerDisplay | 1204 | 1 | — | 0050-number-format.js |
| withSigns | 1205 | 7 | — | 0050-number-format.js |
| displayed | 1212 | 8 | — | 0050-number-format.js |
| mathSource | 1237 | 13 | — | 0050-number-format.js |
| commaMath | 1251 | 17 | — | 0050-number-format.js |
| decSign | 1269 | 1 | — | 0050-number-format.js |
| digitSpaces | 1272 | 1 | — | 0050-number-format.js |
| barsProblem | 1276 | 5 | — | 0050-number-format.js |
| givenExpr | 1283 | 4 | — | 0050-number-format.js |
| formatProblem | 1288 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1342 | 8 | — | 0060-pro.js |
| proOffered | 1350 | 1 | — | 0060-pro.js |
| hasPro | 1351 | 1 | — | 0060-pro.js |
| proGate | 1422 | 6 | — | 0060-pro.js |
| maxPrecision | 1428 | 1 | — | 0060-pro.js |
| try3dLeft | 1438 | 4 | — | 0060-pro.js |
| can3d | 1442 | 1 | — | 0060-pro.js |
| may3d | 1444 | 1 | — | 0060-pro.js |
| open3dOk | 1446 | 6 | — | 0060-pro.js |
| startTry3d | 1452 | 6 | — | 0060-pro.js |
| endTry3d | 1459 | 7 | — | 0060-pro.js |
| showTry3d | 1466 | 1 | — | 0060-pro.js |
| trycadLeft | 1471 | 1 | — | 0060-pro.js |
| trycadMark | 1475 | 1 | — | 0060-pro.js |
| trycadWasOn | 1476 | 1 | — | 0060-pro.js |
| cadOk | 1477 | 12 | — | 0060-pro.js |
| endTrycad | 1489 | 6 | — | 0060-pro.js |
| left3d | 1497 | 6 | — | 0060-pro.js |
| reviewApi | 1527 | 4 | — | 0060-pro.js |
| reviewRec | 1531 | 1 | — | 0060-pro.js |
| installTime | 1539 | 6 | — | 0060-pro.js |
| reviewWhy | 1546 | 22 | — | 0060-pro.js |
| reviewMoment | 1569 | 6 | — | 0060-pro.js |
| askReview | 1575 | 6 | — | 0060-pro.js |
| reviewNote | 1581 | 1 | — | 0060-pro.js |
| noteUse | 1587 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1592 | 9 | — | 0060-pro.js |
| reviewDone | 1602 | 7 | — | 0060-pro.js |
| decimalsOnly | 1616 | 1 | — | 0060-pro.js |
| withFraction | 1618 | 1 | — | 0060-pro.js |
| optsFor | 1619 | 4 | — | 0060-pro.js |
| addNotes | 1626 | 4 | — | 0060-pro.js |
| exactBeside | 1633 | 4 | — | 0060-pro.js |
| plainerForms | 1637 | 19 | — | 0060-pro.js |
| engineOpts | 1656 | 7 | — | 0060-pro.js |
| timeLimit | 1688 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1706 | 14 | — | 0070-history.js |
| histLineCheck | 1748 | 16 | — | 0070-history.js |
| validAnsNo | 1764 | 1 | — | 0070-history.js |
| histNoOf | 1782 | 1 | — | 0070-history.js |
| numberLines | 1785 | 6 | histNo | 0070-history.js |
| ansSkip | 1800 | 1 | — | 0070-history.js |
| setAnsNos | 1809 | 4 | ansNos | 0070-history.js |
| ansOf | 1815 | 13 | — | 0070-history.js |
| ansFollowHistory | 1830 | 9 | — | 0070-history.js |
| ansOfNow | 1840 | 7 | — | 0070-history.js |
| keepAsAns | 1849 | 15 | — | 0070-history.js |
| ansAgain | 1864 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1887 | 6 | — | 0070-history.js |
| ansNowAt | 1894 | 6 | — | 0070-history.js |
| toAsk | 1915 | 1 | — | 0070-history.js |
| askUses | 1916 | 16 | — | 0070-history.js |
| saveHistoryNow | 1933 | 1 | — | 0070-history.js |
| trimHistory | 1936 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1995 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 2001 | 1 | — | 0080-elements-1.js |
| histUser | 2002 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2003 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2029 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2070 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2076 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2097 | 1 | — | 0080-elements-1.js |
| pinchApply | 2100 | 9 | — | 0080-elements-1.js |
| freezeLong | 2113 | 9 | — | 0080-elements-1.js |
| thawLong | 2122 | 1 | — | 0080-elements-1.js |
| bindPinch | 2123 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2233 | 1 | — | 0080-elements-1.js |
| backToDigits | 2272 | 1 | — | 0080-elements-1.js |
| makeKey | 2273 | 50 | — | 0080-elements-1.js |
| bindPress | 2326 | 25 | — | 0080-elements-1.js |
| openVarPop | 2354 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2367 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2373 | 1 | — | 0080-elements-1.js |
| symPage | 2377 | 23 | — | 0080-elements-1.js |
| symFindKey | 2402 | 1 | — | 0080-elements-1.js |
| openSymFind | 2403 | 14 | — | 0080-elements-1.js |
| symFields | 2419 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2437 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2485 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2508 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2509 | 12 | — | 0080-elements-1.js |
| setPage | 2521 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2534 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2547 | 9 | — | 0080-elements-1.js |
| progOn | 2567 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2568 | 4 | — | 0080-elements-1.js |
| progType | 2573 | 7 | — | 0080-elements-1.js |
| progInt | 2581 | 5 | — | 0080-elements-1.js |
| progParts | 2586 | 11 | — | 0080-elements-1.js |
| progBand | 2598 | 10 | progEl | 0080-elements-1.js |
| progSave | 2608 | 1 | — | 0080-elements-1.js |
| rpnClean | 2624 | 10 | — | 0080-elements-1.js |
| rpnItem | 2635 | 8 | — | 0080-elements-1.js |
| rpnLine | 2644 | 1 | — | 0080-elements-1.js |
| rpnFill | 2646 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2653 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2660 | 1 | — | 0080-elements-1.js |
| rpnSave | 2662 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2663 | 1 | — | 0080-elements-1.js |
| rpnKey | 2667 | 7 | — | 0080-elements-1.js |
| rpnArg | 2677 | 14 | — | 0080-elements-1.js |
| rpnWork | 2694 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2704 | 1 | — | 0080-elements-1.js |
| rpnTake | 2705 | 16 | — | 0080-elements-1.js |
| rpnOp | 2721 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2746 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2757 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2768 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2774 | 7 | — | 0080-elements-1.js |
| rpnShown | 2785 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2798 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2827 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2830 | 6 | — | 0080-elements-1.js |
| progRefresh | 2837 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2842 | 37 | — | 0080-elements-1.js |
| stepArrow | 2882 | 1 | — | 0080-elements-1.js |
| offersWords | 2894 | 6 | — | 0080-elements-1.js |
| setExpr | 2942 | 5 | — | 0080-elements-1.js |
| nfOpts | 2951 | 1 | — | 0080-elements-1.js |
| tgt | 2955 | 1 | — | 0080-elements-1.js |
| boxed | 2955 | 1 | — | 0080-elements-1.js |
| targetChanged | 2958 | 1 | — | 0080-elements-1.js |
| boxSelected | 2960 | 1 | — | 0080-elements-1.js |
| stepOver | 2962 | 1 | — | 0080-elements-1.js |
| insert | 2963 | 43 | — | 0080-elements-1.js |
| naturalNow | 3010 | 1 | — | 0080-elements-1.js |
| naturalKey | 3012 | 17 | — | 0080-elements-1.js |
| naturalMove | 3031 | 11 | — | 0080-elements-1.js |
| mlOn | 3050 | 1 | — | 0080-elements-1.js |
| mlSetup | 3060 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3091 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3093 | 1 | — | 0080-elements-1.js |
| mlFromField | 3097 | 23 | — | 0080-elements-1.js |
| mlPlain | 3120 | 5 | — | 0080-elements-1.js |
| mlChanged | 3127 | 9 | — | 0080-elements-1.js |
| mlText | 3136 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3137 | 2 | — | 0080-elements-1.js |
| mlWords | 3140 | 5 | — | 0080-elements-1.js |
| mlInsert | 3146 | 15 | — | 0080-elements-1.js |
| mlAction | 3162 | 8 | — | 0080-elements-1.js |
| action | 3170 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3261 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3375 | 14 | — | 0080-elements-1.js |
| autosize | 3389 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3412 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3419 | 15 | — | 0080-elements-1.js |
| revealX | 3434 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3457 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3496 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3497 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3533 | 1 | — | 0086-key-modes.js |
| kmParen | 3535 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3541 | 5 | — | 0086-key-modes.js |
| kmBuild | 3546 | 12 | — | 0086-key-modes.js |
| firstModes | 3567 | 5 | — | 0086-key-modes.js |
| kmTitle | 3580 | 1 | — | 0086-key-modes.js |
| kmChoose | 3581 | 5 | — | 0086-key-modes.js |
| kmSet | 3586 | 5 | — | 0086-key-modes.js |
| kmSync | 3592 | 24 | — | 0086-key-modes.js |
| kmLeave | 3617 | 1 | — | 0086-key-modes.js |
| focusExpr | 3618 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3632 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3652 | 9 | — | 0090-elements-2.js |
| givenRead | 3668 | 61 | — | 0090-elements-2.js |
| stopped | 3730 | 1 | — | 0090-elements-2.js |
| partOnly | 3732 | 14 | — | 0090-elements-2.js |
| leftOver | 3747 | 4 | — | 0090-elements-2.js |
| normalizeField | 3754 | 7 | — | 0090-elements-2.js |
| draftNow | 3766 | 1 | — | 0090-elements-2.js |
| syncTyping | 3807 | 1 | — | 0090-elements-2.js |
| widthsNow | 3812 | 1 | — | 0090-elements-2.js |
| exprChanged | 3815 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3839 | 1 | — | 0090-elements-2.js |
| asRead | 3840 | 1 | — | 0090-elements-2.js |
| treeProblem | 3863 | 30 | — | 0090-elements-2.js |
| isOpen | 3894 | 1 | — | 0090-elements-2.js |
| updateMathView | 3898 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3932 | 9 | — | 0090-elements-2.js |
| mathMarks | 3944 | 9 | — | 0090-elements-2.js |
| naturalSource | 3959 | 8 | — | 0090-elements-2.js |
| revealAt | 3967 | 10 | — | 0090-elements-2.js |
| revealIn | 3978 | 5 | — | 0090-elements-2.js |
| inputNotes | 4029 | 72 | — | 0090-elements-2.js |
| withNotes | 4103 | 10 | — | 0090-elements-2.js |
| previewFor | 4115 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4140 | 9 | — | 0090-elements-2.js |
| previewRefs | 4152 | 9 | — | 0090-elements-2.js |
| stopPreview | 4163 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4164 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4203 | 17 | — | 0090-elements-2.js |
| resultOf | 4222 | 1 | — | 0090-elements-2.js |
| shownText | 4223 | 6 | — | 0090-elements-2.js |
| displayResult | 4229 | 7 | — | 0090-elements-2.js |
| typedAgain | 4240 | 5 | — | 0090-elements-2.js |
| copyResultText | 4245 | 5 | — | 0090-elements-2.js |
| latexOf | 4253 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4287 | 20 | — | 0090-elements-2.js |
| ungroupText | 4309 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4315 | 4 | — | 0090-elements-2.js |
| resultText | 4319 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4330 | 40 | — | 0090-elements-2.js |
| supText | 4383 | 1 | — | 0090-elements-2.js |
| topApprox | 4385 | 13 | — | 0090-elements-2.js |
| answerWords | 4401 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4409 | 1 | — | 0090-elements-2.js |
| solved | 4410 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4413 | 1 | — | 0090-elements-2.js |
| resultLines | 4423 | 7 | — | 0090-elements-2.js |
| hasUnits | 4431 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4439 | 7 | — | 0090-elements-2.js |
| numberNodes | 4449 | 41 | — | 0090-elements-2.js |
| plainInto | 4491 | 14 | — | 0090-elements-2.js |
| groupText | 4511 | 14 | — | 0090-elements-2.js |
| mathWords | 4529 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4593 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4624 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4661 | 13 | — | 0090-elements-2.js |
| showResult | 4675 | 9 | — | 0090-elements-2.js |
| nearFit | 4684 | 12 | — | 0090-elements-2.js |
| showOnly | 4696 | 20 | — | 0090-elements-2.js |
| showReply | 4716 | 1 | — | 0090-elements-2.js |
| fitLines | 4719 | 37 | — | 0090-elements-2.js |
| isMathWord | 4759 | 1 | — | 0090-elements-2.js |
| mathResult | 4762 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4977 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4978 | 6 | — | 0090-elements-2.js |
| argName | 5064 | 8 | — | 0090-elements-2.js |
| argNames | 5072 | 1 | — | 0090-elements-2.js |
| kindText | 5073 | 7 | — | 0090-elements-2.js |
| lineMessage | 5083 | 1 | — | 0090-elements-2.js |
| localMessage | 5084 | 1 | — | 0090-elements-2.js |
| engineMessage | 5085 | 16 | — | 0090-elements-2.js |
| sayable | 5109 | 1 | — | 0090-elements-2.js |
| POLE | 5110 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5111 | 1 | — | 0090-elements-2.js |
| typedCall | 5113 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5117 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5128 | 1 | — | 0100-giac-1.js |
| casKind | 5132 | 4 | — | 0100-giac-1.js |
| lateReply | 5136 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5138 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5151 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5152 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5162 | 7 | — | 0100-giac-1.js |
| casHint | 5170 | 13 | — | 0100-giac-1.js |
| casLoad | 5186 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5190 | 9 | — | 0100-giac-1.js |
| casFailText | 5201 | 1 | — | 0100-giac-1.js |
| casPlain | 5208 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5209 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5214 | 6 | — | 0100-giac-1.js |
| casChecks | 5223 | 1 | — | 0100-giac-1.js |
| casSame | 5224 | 1 | — | 0100-giac-1.js |
| casClose | 5224 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5225 | 1 | — | 0100-giac-1.js |
| casCheck | 5225 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5232 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5262 | 21 | — | 0100-giac-1.js |
| casAngled | 5288 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5294 | 16 | — | 0100-giac-1.js |
| casSigned | 5313 | 9 | — | 0100-giac-1.js |
| casTry | 5323 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5471 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5494 | 65 | — | 0100-giac-1.js |
| whyNone | 5560 | 6 | — | 0100-giac-1.js |
| topArgs | 5567 | 10 | — | 0100-giac-1.js |
| orderNote | 5579 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5582 | 1 | — | 0100-giac-1.js |
| engineForm | 5583 | 1 | — | 0100-giac-1.js |
| exactAgain | 5594 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5605 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5643 | 15 | — | 0100-giac-1.js |
| quantityName | 5658 | 1 | — | 0100-giac-1.js |
| dimText | 5660 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5672 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5682 | 11 | — | 0100-giac-1.js |
| targetOf | 5694 | 19 | — | 0100-giac-1.js |
| dimSum | 5714 | 1 | — | 0100-giac-1.js |
| powersOf | 5715 | 1 | — | 0100-giac-1.js |
| sourceOf | 5717 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5736 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5737 | 1 | — | 0100-giac-1.js |
| otherKind | 5738 | 1 | — | 0100-giac-1.js |
| nearKind | 5741 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5799 | 25 | — | 0100-giac-1.js |
| showPreview | 5832 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5842 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5843 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5844 | 39 | — | 0100-giac-1.js |
| inchHint | 5886 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5900 | 1 | — | 0100-giac-1.js |
| symbolNote | 5903 | 21 | — | 0100-giac-1.js |
| inNote | 5925 | 4 | — | 0100-giac-1.js |
| inchNote | 5929 | 10 | — | 0100-giac-1.js |
| cutMessage | 5940 | 6 | — | 0100-giac-1.js |
| STARTING | 5947 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5962 | 1 | — | 0100-giac-1.js |
| fieldStep | 5963 | 1 | — | 0100-giac-1.js |
| later | 5964 | 1 | — | 0100-giac-1.js |
| waits | 5965 | 1 | — | 0100-giac-1.js |
| commit | 5986 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6005 | 5 | — | 0100-giac-1.js |
| unanswered | 6012 | 7 | — | 0100-giac-1.js |
| exactCame | 6022 | 3 | — | 0100-giac-1.js |
| commitWork | 6025 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6310 | 1 | — | 0100-giac-1.js |
| keptStale | 6311 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6315 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6319 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6330 | 11 | — | 0100-giac-1.js |
| keepLine | 6341 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6382 | 20 | — | 0100-giac-1.js |
| releaseKept | 6404 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6437 | 1 | — | 0100-giac-1.js |
| keptCut | 6444 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6495 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6520 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6553 | 16 | — | 0100-giac-1.js |
| definitionKept | 6571 | 23 | — | 0100-giac-1.js |
| definitionMade | 6594 | 11 | — | 0100-giac-1.js |
| setInput | 6605 | 13 | — | 0100-giac-1.js |
| hasAns | 6624 | 1 | — | 0110-giac-2.js |
| ansResolved | 6625 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6646 | 7 | — | 0110-giac-2.js |
| announce | 6678 | 7 | — | 0110-giac-2.js |
| formBoxes | 6708 | 1 | — | 0110-giac-2.js |
| cfRow | 6710 | 1 | — | 0110-giac-2.js |
| cfCol | 6711 | 1 | — | 0110-giac-2.js |
| cfOp | 6712 | 1 | — | 0110-giac-2.js |
| cfBig | 6713 | 1 | — | 0110-giac-2.js |
| cfT | 6714 | 1 | — | 0110-giac-2.js |
| cfLbl | 6715 | 1 | — | 0110-giac-2.js |
| textWidth | 6815 | 1 | — | 0110-giac-2.js |
| cfTeX | 6817 | 1 | — | 0110-giac-2.js |
| renderTeX | 6818 | 4 | — | 0110-giac-2.js |
| scanBox | 6826 | 11 | — | 0110-giac-2.js |
| boxText | 6838 | 5 | — | 0110-giac-2.js |
| asUnknown | 6846 | 5 | — | 0110-giac-2.js |
| formUnknown | 6854 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6856 | 9 | — | 0110-giac-2.js |
| formVar | 6866 | 5 | — | 0110-giac-2.js |
| formValue | 6871 | 10 | — | 0110-giac-2.js |
| eqNames | 6882 | 4 | — | 0110-giac-2.js |
| countEq | 6886 | 1 | — | 0110-giac-2.js |
| formProblems | 6888 | 36 | — | 0110-giac-2.js |
| formMissing | 6925 | 9 | — | 0110-giac-2.js |
| openForm | 6935 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7058 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7120 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7144 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7194 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7198 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7233 | 7 | — | 0110-giac-2.js |
| showCellPos | 7240 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7245 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7274 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7284 | 1 | — | 0110-giac-2.js |
| buildEquations | 7285 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7319 | 2 | — | 0110-giac-2.js |
| removeEquation | 7321 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7332 | 6 | — | 0110-giac-2.js |
| eqSide | 7339 | 5 | — | 0110-giac-2.js |
| solveExpr | 7344 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7358 | 4 | — | 0110-giac-2.js |
| closeForm | 7362 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7374 | 4 | — | 0110-giac-2.js |
| focusBox | 7381 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7390 | 11 | — | 0110-giac-2.js |
| formEnter | 7404 | 17 | — | 0110-giac-2.js |
| formChanged | 7421 | 68 | — | 0110-giac-2.js |
| revealResult | 7493 | 14 | — | 0110-giac-2.js |
| formInsert | 7508 | 16 | — | 0110-giac-2.js |
| formCalculate | 7524 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7557 | 8 | — | 0110-giac-2.js |
| formRestore | 7565 | 8 | — | 0110-giac-2.js |
| formRemember | 7574 | 19 | — | 0110-giac-2.js |
| keepDraft | 7596 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7601 | 5 | — | 0110-giac-2.js |
| formStep | 7607 | 14 | — | 0110-giac-2.js |
| formClear | 7621 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7632 | 23 | — | 0110-giac-2.js |
| matrixCells | 7656 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7666 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7679 | 8 | — | 0110-giac-2.js |
| tableIn | 7696 | 19 | — | 0110-giac-2.js |
| splitRow | 7715 | 1 | — | 0110-giac-2.js |
| pasteValue | 7731 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7739 | 10 | — | 0110-giac-2.js |
| pastedValues | 7750 | 7 | — | 0110-giac-2.js |
| pastedCells | 7758 | 8 | — | 0110-giac-2.js |
| pasteText | 7768 | 6 | — | 0110-giac-2.js |
| clipApi | 7777 | 1 | — | 0110-giac-2.js |
| clipShow | 7780 | 4 | — | 0110-giac-2.js |
| clipLook | 7784 | 8 | — | 0110-giac-2.js |
| clipPaste | 7792 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7805 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7874 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7883 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7912 | 27 | — | 0110-giac-2.js |
| parseBlock | 7940 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7954 | 21 | — | 0110-giac-2.js |
| formPaste | 7975 | 28 | — | 0110-giac-2.js |
| splitTop | 8005 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8016 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8059 | 9 | — | 0110-giac-2.js |
| hasX | 8074 | 1 | — | 0110-giac-2.js |
| r6 | 8075 | 1 | — | 0110-giac-2.js |
| eqVars | 8076 | 4 | — | 0110-giac-2.js |
| formGraphable | 8080 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8100 | 12 | — | 0110-giac-2.js |
| around | 8112 | 1 | — | 0110-giac-2.js |
| pairText | 8114 | 1 | — | 0110-giac-2.js |
| formGraph | 8115 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8199 | 11 | — | 0120-giac-3.js |
| plotSystem | 8211 | 15 | — | 0120-giac-3.js |
| matrixRows | 8237 | 15 | — | 0120-giac-3.js |
| graphRoute | 8252 | 39 | — | 0120-giac-3.js |
| graphOf | 8291 | 23 | — | 0120-giac-3.js |
| graphLabel | 8315 | 2 | — | 0120-giac-3.js |
| plottable | 8322 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8334 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8351 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8361 | 1 | — | 0120-giac-3.js |
| beforeClose | 8363 | 4 | — | 0120-giac-3.js |
| selectBox | 8369 | 17 | — | 0120-giac-3.js |
| firstPart | 8388 | 1 | — | 0120-giac-3.js |
| referenceParts | 8402 | 1 | — | 0120-giac-3.js |
| referenceText | 8403 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8404 | 1 | — | 0120-giac-3.js |
| lineRefs | 8406 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8407 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8434 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8456 | 1 | — | 0120-giac-3.js |
| asValue | 8459 | 1 | — | 0120-giac-3.js |
| refsPut | 8461 | 23 | — | 0120-giac-3.js |
| putAns | 8490 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8501 | 1 | — | 0120-giac-3.js |
| isOwnName | 8512 | 1 | — | 0120-giac-3.js |
| ansApart | 8513 | 1 | — | 0120-giac-3.js |
| ansFixed | 8514 | 12 | — | 0120-giac-3.js |
| ansNot | 8526 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8541 | 1 | — | 0120-giac-3.js |
| hasConstant | 8574 | 4 | — | 0120-giac-3.js |
| madeFunction | 8579 | 1 | — | 0120-giac-3.js |
| rowValue | 8581 | 10 | — | 0120-giac-3.js |
| wrapValue | 8596 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8599 | 7 | — | 0120-giac-3.js |
| roundHowText | 8607 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8613 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8619 | 1 | — | 0120-giac-3.js |
| sureZeros | 8624 | 6 | — | 0120-giac-3.js |
| endsOf | 8631 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8635 | 1 | — | 0120-giac-3.js |
| farFrom | 8637 | 8 | — | 0120-giac-3.js |
| halfUlp | 8646 | 1 | — | 0120-giac-3.js |
| keptValue | 8654 | 11 | — | 0120-giac-3.js |
| applyUnc | 8667 | 1 | — | 0120-giac-3.js |
| settlePM | 8672 | 1 | — | 0120-giac-3.js |
| settleUnc | 8677 | 24 | — | 0120-giac-3.js |
| pmRight | 8718 | 1 | — | 0120-giac-3.js |
| lossKind | 8719 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8734 | 1 | — | 0120-giac-3.js |
| lossFound | 8738 | 18 | — | 0120-giac-3.js |
| settleLoss | 8758 | 35 | — | 0120-giac-3.js |
| lossPreview | 8795 | 6 | — | 0120-giac-3.js |
| decParts | 8803 | 1 | — | 0120-giac-3.js |
| sigDigits | 8805 | 1 | — | 0120-giac-3.js |
| roundSig | 8807 | 1 | — | 0120-giac-3.js |
| decAgree | 8809 | 1 | — | 0120-giac-3.js |
| curPrecision | 8811 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8815 | 1 | — | 0120-giac-3.js |
| ansBack | 8831 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8848 | 1 | — | 0120-giac-3.js |
| bigGet | 8854 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8857 | 1 | — | 0120-giac-3.js |
| bigTried | 8858 | 1 | — | 0120-giac-3.js |
| hpGet | 8859 | 1 | — | 0120-giac-3.js |
| selUnc | 8863 | 5 | — | 0120-giac-3.js |
| lineUsable | 8869 | 1 | — | 0120-giac-3.js |
| refApprox | 8871 | 7 | — | 0120-giac-3.js |
| refineRefs | 8882 | 36 | — | 0120-giac-3.js |
| askExact | 8928 | 8 | — | 0120-giac-3.js |
| askValue | 8936 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8952 | 23 | — | 0120-giac-3.js |
| knowSure | 8977 | 26 | — | 0120-giac-3.js |
| sureRefs | 9004 | 6 | — | 0120-giac-3.js |
| lineAgain | 9015 | 1 | — | 0120-giac-3.js |
| ungrouped | 9016 | 1 | — | 0120-giac-3.js |
| bigExact | 9017 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9058 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9070 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9076 | 4 | — | 0120-giac-3.js |
| insertResult | 9081 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9119 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9128 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9130 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9136 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9137 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9145 | 1 | — | 0120-giac-3.js |
| renderHistory | 9153 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9192 | 6 | — | 0120-giac-3.js |
| drawOlder | 9198 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9215 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9219 | 12 | — | 0120-giac-3.js |
| seenExpr | 9232 | 1 | — | 0120-giac-3.js |
| historyItem | 9234 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9299 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9325 | 16 | — | 0120-giac-3.js |
| oneItems | 9348 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9349 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9350 | 11 | — | 0120-giac-3.js |
| oneLines | 9361 | 19 | — | 0120-giac-3.js |
| edgeFade | 9382 | 6 | — | 0120-giac-3.js |
| fadeSel | 9393 | 1 | — | 0120-giac-3.js |
| fadesIn | 9394 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9407 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9420 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9454 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9476 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9477 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9485 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9520 | 1 | — | 0120-giac-3.js |
| historyMenu | 9521 | 93 | — | 0120-giac-3.js |
| functionOfX | 9616 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9625 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9640 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9699 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9706 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9716 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9728 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9743 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9748 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9761 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9763 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9776 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9779 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9800 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9806 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9807 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9814 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9844 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9845 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9849 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9868 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9987 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10035 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10225 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10290 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10325 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10346 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11460 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11474 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11477 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11483 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11484 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11501 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11505 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11506 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11518 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11528 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11590 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11630 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11763 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11779 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11779 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11780 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11829 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11832 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11885 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11892 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11893 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11905 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11906 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11907 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11908 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11914 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11943 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11950 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11962 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11971 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11987 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 12041 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12082 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12091 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12100 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12109 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12119 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12135 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12143 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12149 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12165 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12169 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12181 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12182 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12184 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12187 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12193 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12209 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12210 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12212 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12219 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12240 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12251 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12262 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12285 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12295 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12305 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12312 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12320 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12321 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12370 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12374 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12386 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12440 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12452 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12470 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12471 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12472 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12472 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12472 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12476 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12487 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12488 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12494 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12511 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12518 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12529 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12537 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12565 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12567 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12581 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12596 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12629 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12643 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12650 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12651 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12669 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12674 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12837 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12848 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12866 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12875 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12896 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12902 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12923 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12929 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12939 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12954 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12987 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12992 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 13031 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 13059 | 4 | — | 0150-a-line-of-the.js |
| layers | 13063 | 18 | — | 0150-a-line-of-the.js |
| panel | 13083 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13129 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13204 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13235 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13252 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13303 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13333 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13361 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13366 | 14 | — | 0160-examples.js |
| runStarter | 13380 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13390 | 1 | — | 0160-examples.js |
| useExample | 13532 | 4 | — | 0160-examples.js |
| openExamples | 13536 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13572 | 8 | — | 0170-catalogs.js |
| readCatalog | 13594 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13663 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13671 | 7 | — | 0170-catalogs.js |
| catName | 13719 | 1 | — | 0170-catalogs.js |
| openCatalog | 13889 | 67 | — | 0170-catalogs.js |
| localName | 13961 | 8 | — | 0170-catalogs.js |
| catalogRow | 13969 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 14010 | 6 | — | 0170-catalogs.js |
| argSep | 14018 | 1 | — | 0170-catalogs.js |
| syntaxText | 14019 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14030 | 4 | — | 0170-catalogs.js |
| useItem | 14034 | 5 | — | 0170-catalogs.js |
| unitText | 14077 | 5 | — | 0170-catalogs.js |
| loadSugData | 14082 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14089 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14117 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14133 | 15 | — | 0170-catalogs.js |
| unitsIn | 14150 | 14 | — | 0170-catalogs.js |
| unitNote | 14164 | 1 | — | 0170-catalogs.js |
| conversionChips | 14204 | 13 | — | 0170-catalogs.js |
| nameChips | 14219 | 40 | — | 0170-catalogs.js |
| ownChips | 14260 | 7 | — | 0170-catalogs.js |
| unitCategory | 14268 | 4 | — | 0170-catalogs.js |
| showSuggest | 14272 | 11 | — | 0170-catalogs.js |
| applySuggest | 14284 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14310 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14352 | 62 | — | 0170-catalogs.js |
| argContext | 14420 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14438 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14475 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14509 | 1 | — | 0180-plot.js |
| topParts | 14511 | 12 | — | 0180-plot.js |
| topEquals | 14524 | 9 | — | 0180-plot.js |
| polarText | 14534 | 1 | — | 0180-plot.js |
| lineItems | 14536 | 28 | — | 0180-plot.js |
| equal2dKey | 14568 | 1 | — | 0180-plot.js |
| equal2dFor | 14569 | 9 | — | 0180-plot.js |
| plotItems | 14578 | 7 | — | 0180-plot.js |
| itemDefines | 14588 | 1 | — | 0180-plot.js |
| boxKind | 14603 | 1 | — | 0180-plot.js |
| tRange | 14605 | 1 | — | 0180-plot.js |
| sampleCurve | 14607 | 28 | — | 0180-plot.js |
| marchCells | 14637 | 48 | — | 0180-plot.js |
| gridAxis | 14685 | 1 | — | 0180-plot.js |
| computeImplicit | 14687 | 50 | — | 0180-plot.js |
| implicitWindow | 14738 | 8 | — | 0180-plot.js |
| shownExpr | 14749 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14761 | 1 | — | 0190-sliders.js |
| fkLetters | 14764 | 4 | — | 0190-sliders.js |
| sliderLetters | 14768 | 10 | — | 0190-sliders.js |
| withSliders | 14779 | 4 | — | 0190-sliders.js |
| sliderOf | 14786 | 9 | — | 0190-sliders.js |
| sliderSet | 14795 | 5 | — | 0190-sliders.js |
| sliderValues | 14800 | 5 | — | 0190-sliders.js |
| sliderShown | 14805 | 1 | — | 0190-sliders.js |
| sliderBox | 14808 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14936 | 22 | — | 0190-sliders.js |
| sliderGif | 14960 | 39 | — | 0190-sliders.js |
| frameWithBand | 15000 | 12 | — | 0190-sliders.js |
| closedCurve | 15014 | 6 | — | 0190-sliders.js |
| selfCrossings | 15026 | 35 | — | 0190-sliders.js |
| crossesItself | 15061 | 40 | — | 0190-sliders.js |
| polarCover | 15110 | 42 | — | 0190-sliders.js |
| overlapShare | 15152 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15192 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15223 | 1 | — | 0190-sliders.js |
| curveValue | 15224 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15245 | 23 | — | 0190-sliders.js |
| computeCurves | 15268 | 12 | — | 0190-sliders.js |
| curvesBox | 15281 | 8 | — | 0190-sliders.js |
| drawCurves | 15289 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15309 | 10 | — | 0190-sliders.js |
| openPlot | 15319 | 213 | — | 0190-sliders.js |
| openPlotWith | 15540 | 30 | — | 0190-sliders.js |
| askEngine | 15575 | 4 | — | 0190-sliders.js |
| askNumber | 15584 | 4 | — | 0190-sliders.js |
| askText | 15590 | 1 | — | 0190-sliders.js |
| withoutC | 15594 | 8 | — | 0190-sliders.js |
| applyPending | 15603 | 45 | — | 0190-sliders.js |
| compute | 15662 | 100 | — | 0190-sliders.js |
| autoView | 15762 | 58 | — | 0190-sliders.js |
| ctlRoom | 15821 | 4 | — | 0190-sliders.js |
| withoutRoom | 15826 | 5 | — | 0190-sliders.js |
| gifRoom | 15832 | 5 | — | 0190-sliders.js |
| niceStep | 15837 | 6 | — | 0190-sliders.js |
| fmt | 15844 | 7 | — | 0190-sliders.js |
| gridValues | 15853 | 8 | — | 0190-sliders.js |
| viewOk | 15862 | 4 | — | 0190-sliders.js |
| draw | 15866 | 108 | — | 0190-sliders.js |
| gripX | 15976 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15977 | 28 | — | 0190-sliders.js |
| shortValue | 16007 | 10 | — | 0190-sliders.js |
| zoom | 16017 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16048 | 134 | — | 0190-sliders.js |
| showPoint | 16182 | 22 | — | 0190-sliders.js |
| setItems | 16205 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16237 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16285 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16286 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16291 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16310 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16314 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16315 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16330 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16359 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16373 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16398 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16469 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16473 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16485 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16499 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16505 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16514 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16540 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16558 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16582 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16594 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16606 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16616 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16636 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16659 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16667 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16669 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16683 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16711 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16717 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16739 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16741 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16761 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16784 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16790 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16798 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16820 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16851 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16857 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16867 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16899 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16919 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16921 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16931 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16949 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16957 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16966 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16996 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17008 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17021 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17023 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17028 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17034 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17035 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17037 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17038 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17045 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17055 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17063 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17115 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17136 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17141 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17149 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17164 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17196 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17265 | 65 | — | 0230-area.js |
| syncAreaBox | 17331 | 8 | — | 0230-area.js |
| setAreaOpen | 17341 | 11 | — | 0230-area.js |
| revToggled | 17354 | 11 | — | 0230-area.js |
| revFailed | 17373 | 6 | — | 0230-area.js |
| revLit | 17379 | 1 | — | 0230-area.js |
| revTo3d | 17380 | 25 | — | 0230-area.js |
| revHint | 17407 | 13 | — | 0230-area.js |
| revReady | 17422 | 7 | — | 0230-area.js |
| buildShapes | 17433 | 27 | — | 0230-area.js |
| buildShapes2d | 17460 | 1 | — | 0230-area.js |
| drawShape2d | 17463 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17475 | 23 | — | 0230-area.js |
| areaG | 17498 | 1 | — | 0230-area.js |
| areaTyped | 17502 | 1 | — | 0230-area.js |
| areaPairChanged | 17503 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17575 | 16 | — | 0230-area.js |
| findCrossings | 17595 | 52 | — | 0230-area.js |
| crossingsOver | 17650 | 12 | — | 0230-area.js |
| placeDigits | 17665 | 1 | — | 0230-area.js |
| short | 17666 | 1 | — | 0230-area.js |
| splitRoots | 17668 | 8 | — | 0230-area.js |
| computeArea | 17679 | 12 | — | 0230-area.js |
| areaNotDrawn | 17692 | 10 | — | 0230-area.js |
| areaKey | 17703 | 4 | — | 0230-area.js |
| showAreaMode | 17707 | 7 | — | 0230-area.js |
| setAreaMode | 17714 | 11 | — | 0230-area.js |
| revealArea | 17726 | 9 | — | 0230-area.js |
| computeAreaOnly | 17736 | 95 | — | 0230-area.js |
| seriesY | 17833 | 11 | — | 0230-area.js |
| drawArea | 17844 | 88 | — | 0230-area.js |
| fmtK | 17933 | 5 | — | 0230-area.js |
| revState | 17939 | 4 | — | 0230-area.js |
| revUndoable | 17943 | 12 | — | 0230-area.js |
| revRestore | 17955 | 7 | — | 0230-area.js |
| revOpen | 17963 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17982 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17983 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17985 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17990 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18002 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18005 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18018 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18033 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18082 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18089 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18096 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18107 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18130 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18151 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18165 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18175 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18179 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18234 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18236 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18382 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18409 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18500 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18646 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18678 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18691 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18707 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18708 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18710 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18722 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18735 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18742 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18746 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18757 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18963 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18980 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19146 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19164 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19167 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19191 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19211 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19218 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19243 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19256 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19322 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19435 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19470 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19483 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19513 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19535 | 1 | — | 0260-volume.js |
| shapeTo3d | 19537 | 7 | — | 0260-volume.js |
| buildVolume3d | 19544 | 147 | — | 0260-volume.js |
| volumeAuto | 19693 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19705 | 7 | — | 0260-volume.js |
| drawSphere | 19714 | 26 | — | 0260-volume.js |
| clearVolume | 19741 | 8 | — | 0260-volume.js |
| setVolumeShade | 19751 | 15 | — | 0260-volume.js |
| solidNow | 19774 | 7 | — | 0260-volume.js |
| showSolidValues | 19781 | 17 | — | 0260-volume.js |
| solidRefresh | 19799 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19804 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19811 | 30 | — | 0260-volume.js |
| volumeSetup | 19842 | 10 | — | 0260-volume.js |
| realRegion | 19862 | 10 | — | 0260-volume.js |
| findRealRegion | 19872 | 58 | — | 0260-volume.js |
| signChanges | 19931 | 9 | — | 0260-volume.js |
| polar | 19940 | 1 | — | 0260-volume.js |
| regionExpr | 19943 | 6 | — | 0260-volume.js |
| regionNumeric | 19951 | 10 | — | 0260-volume.js |
| regionDigits | 19962 | 1 | — | 0260-volume.js |
| regionExact | 19968 | 1 | — | 0260-volume.js |
| regionIntegral | 19971 | 8 | — | 0260-volume.js |
| aboutValue | 19980 | 1 | — | 0260-volume.js |
| computeVolume | 19983 | 32 | — | 0260-volume.js |
| encOffer | 20018 | 9 | — | 0260-volume.js |
| computeSurface | 20029 | 71 | — | 0260-volume.js |
| encD | 20123 | 1 | — | 0260-volume.js |
| encGrid | 20125 | 5 | — | 0260-volume.js |
| encParts | 20131 | 22 | — | 0260-volume.js |
| encEdge | 20155 | 14 | — | 0260-volume.js |
| nearSimples | 20170 | 12 | — | 0260-volume.js |
| nearSimple | 20182 | 1 | — | 0260-volume.js |
| shiftSq | 20184 | 1 | — | 0260-volume.js |
| encValues | 20186 | 1 | — | 0260-volume.js |
| encRound | 20188 | 39 | — | 0260-volume.js |
| encRect | 20229 | 33 | — | 0260-volume.js |
| encSum | 20264 | 28 | — | 0260-volume.js |
| encNumeric | 20294 | 6 | — | 0260-volume.js |
| encText | 20301 | 12 | — | 0260-volume.js |
| encExpr | 20315 | 13 | — | 0260-volume.js |
| encIntegral | 20330 | 20 | — | 0260-volume.js |
| encRegion | 20353 | 34 | — | 0260-volume.js |
| computeEnclosed | 20388 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20478 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20479 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20492 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20504 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20525 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20527 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20627 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20700 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20717 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20717 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20719 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20727 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20742 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20750 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20756 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20791 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20801 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20813 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20897 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20903 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20912 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20991 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20993 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21002 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21027 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21058 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21124 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21144 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21157 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21168 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21169 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21175 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21233 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21234 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21234 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21235 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21236 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21237 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21238 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21275 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21289 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21290 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21296 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21320 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21329 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21364 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21371 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21374 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21381 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21399 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21406 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21434 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21440 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21441 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21631 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21644 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21694 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21702 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21718 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21752 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21770 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21771 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21778 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21784 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21796 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21801 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21816 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21835 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21856 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21906 | 10 | — | 0290-3d-plot-1.js |
| labText | 21917 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21920 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21921 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21932 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21947 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21952 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21971 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21986 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22015 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22017 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22019 | 1 | — | 0290-3d-plot-1.js |
| digits | 22021 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22031 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22035 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22042 | 29 | — | 0290-3d-plot-1.js |
| digText | 22072 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22081 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22083 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22085 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22089 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22101 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22181 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22190 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22206 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22213 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22388 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22415 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22444 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22465 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22477 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22490 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22503 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22561 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22564 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22593 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22671 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22702 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22743 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22788 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22795 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22801 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22810 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22815 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22821 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22822 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22823 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22827 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22828 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22829 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22837 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22889 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22913 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22970 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23000 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23033 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23057 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23064 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23123 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23130 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23341 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23360 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23403 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23406 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23407 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23409 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23413 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23419 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23534 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23583 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23603 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23738 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23751 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23808 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23929 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24094 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24137 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24338 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24359 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24361 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24372 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24391 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24422 | 1 | — | 0310-3d-plot-3.js |
| pp | 24424 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24427 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24434 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24444 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24451 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24489 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24529 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24537 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24544 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24574 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24576 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24583 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24600 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24614 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24689 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24804 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24874 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24903 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24956 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24981 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25040 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25052 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25304 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25308 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26097 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26110 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26131 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26162 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26382 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26383 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26385 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26394 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26395 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26399 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26407 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26408 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26414 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26425 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26426 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26439 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26472 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26486 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26506 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26528 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26551 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26571 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26588 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26593 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26599 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26613 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26614 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26639 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26665 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26679 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26704 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26714 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26724 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26751 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27298 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27304 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27308 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27309 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27310 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27316 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27335 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27393 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27397 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27403 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27411 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27424 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27638 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27695 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27698 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27701 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27702 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27703 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27729 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27736 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27748 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27757 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27777 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27800 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27806 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27810 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27829 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27867 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27911 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27945 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27947 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27948 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27954 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27956 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27968 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27981 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27993 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28004 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28023 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28036 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28058 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28065 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28077 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28082 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28127 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28155 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28170 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28218 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28466 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28491 | 14 | — | 0380-user-definitions.js |
| noteNames | 28506 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28525 | 8 | — | 0380-user-definitions.js |
| noArgument | 28534 | 1 | — | 0380-user-definitions.js |
| savedForm | 28536 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28541 | 30 | — | 0380-user-definitions.js |
| renameDef | 28575 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28586 | 5 | — | 0380-user-definitions.js |
| defsNow | 28642 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28648 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28664 | 1 | — | 0380-user-definitions.js |
| openDefs | 28665 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28820 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28828 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28847 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28882 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28893 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28894 | 5 | — | 0400-history-search-selection.js |
| againFor | 28902 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28909 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28916 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28926 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28930 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28978 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28990 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29011 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29023 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29036 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29049 | 1 | — | 0400-history-search-selection.js |
| selParts | 29053 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29062 | 46 | — | 0400-history-search-selection.js |
| selKey | 29113 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29114 | 26 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29141 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29170 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29178 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29207 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29214 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29228 | 15 | — | 0400-history-search-selection.js |
| putSum | 29244 | 37 | — | 0400-history-search-selection.js |
| selMore | 29281 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29319 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29324 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29336 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29337 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29353 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29362 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29400 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29414 | 7 | — | 0410-memory-keys.js |
| showMemory | 29421 | 12 | — | 0410-memory-keys.js |
| memOp | 29439 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29459 | 1 | — | 0410-memory-keys.js |
| memRecall | 29468 | 3 | — | 0410-memory-keys.js |
| memAdd | 29473 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29547 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29552 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29567 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29585 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29600 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29617 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29622 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29639 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29649 | 5 | — | 0420-what-is-new.js |
| CARDS | 29656 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29667 | 5 | — | 0420-what-is-new.js |
| closeNews | 29674 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29675 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29719 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29742 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29743 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29746 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29757 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29759 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29787 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29793 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29801 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29806 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29816 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29866 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29868 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29884 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29894 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29904 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29912 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29914 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29935 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29957 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29975 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29984 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30001 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30004 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30010 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30019 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30029 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30040 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30065 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30069 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30076 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30097 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30098 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30112 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30118 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30124 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30139 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30243 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30250 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30278 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30284 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30293 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30300 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30307 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30313 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30318 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30323 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30324 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30325 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30334 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30339 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30350 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30357 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30381 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30384 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30398 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30399 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30408 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30439 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30449 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30454 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30457 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30460 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30464 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30475 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30494 | 257 | — | 0440-everyday-calculations.js |
| showTable | 30753 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30770 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30772 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30780 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30784 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30791 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30800 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30807 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30814 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30837 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30838 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30844 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30848 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30860 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30874 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30938 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 30971 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30972 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31061 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31078 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31083 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31089 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31127 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31129 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31131 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31134 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31141 | 1 | — | 0440-everyday-calculations.js |
| grown | 31144 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31149 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31263 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31265 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31305 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31312 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31314 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31315 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31317 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31317 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31319 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31321 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31324 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31328 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31328 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31330 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31331 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31332 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31334 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31336 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31349 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31353 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31354 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31358 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31418 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31426 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31433 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31448 | 64 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31513 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31612 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31686 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31737 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31814 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31858 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31868 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31930 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31937 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31939 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31959 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31960 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31961 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31963 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31966 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31967 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 32013 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 32028 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32032 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32038 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32044 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32091 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32107 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32109 | 5 | — | 0460-statistics-1.js |
| statNum | 32115 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32130 | 5 | — | 0460-statistics-1.js |
| statVal | 32139 | 4 | — | 0460-statistics-1.js |
| statPlain | 32151 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32162 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32174 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32186 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32199 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32206 | 4 | — | 0460-statistics-1.js |
| statMedian | 32216 | 1 | — | 0460-statistics-1.js |
| statSum | 32220 | 5 | — | 0460-statistics-1.js |
| statDevs | 32227 | 4 | — | 0460-statistics-1.js |
| statOne | 32232 | 17 | — | 0460-statistics-1.js |
| allSame | 32252 | 1 | — | 0460-statistics-1.js |
| statLine | 32255 | 17 | — | 0460-statistics-1.js |
| statR2 | 32275 | 9 | — | 0460-statistics-1.js |
| statModels | 32285 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32410 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32424 | 1 | — | 0460-statistics-1.js |
| notePut | 32425 | 1 | — | 0460-statistics-1.js |
| noteSum | 32426 | 1 | — | 0460-statistics-1.js |
| cellPut | 32429 | 1 | — | 0460-statistics-1.js |
| cellSum | 32430 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32431 | 21 | — | 0460-statistics-1.js |
| slipKey | 32480 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32482 | 155 | — | 0460-statistics-1.js |
| importDecode | 32654 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32672 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32693 | 7 | — | 0460-statistics-1.js |
| importParse | 32701 | 33 | — | 0460-statistics-1.js |
| importFailText | 32734 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32748 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32763 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32839 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32863 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32869 | 2 | — | 0460-statistics-1.js |
| noteWord | 32873 | 1 | — | 0460-statistics-1.js |
| noteUses | 32875 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32889 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33602 | 9 | — | 0470-statistics-2.js |
| DISTS | 33612 | 7 | — | 0470-statistics-2.js |
| distCheck | 33621 | 7 | — | 0470-statistics-2.js |
| distPdf | 33629 | 14 | — | 0470-statistics-2.js |
| distMoments | 33664 | 7 | — | 0470-statistics-2.js |
| distRange | 33671 | 8 | — | 0470-statistics-2.js |
| distExpr | 33685 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33700 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33720 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33763 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33791 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33807 | 8 | — | 0470-statistics-2.js |
| tickNum | 33815 | 1 | — | 0470-statistics-2.js |
| binStep | 33819 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33830 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33832 | 1 | — | 0470-statistics-2.js |
| statsNow | 33838 | 1 | — | 0470-statistics-2.js |
| statsWith | 33845 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33857 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33880 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33894 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34650 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34656 | 5 | — | 0470-statistics-2.js |
| unitKind | 34674 | 1 | — | 0470-statistics-2.js |
| convUnits | 34677 | 1 | — | 0470-statistics-2.js |
| unitShort | 34679 | 1 | — | 0470-statistics-2.js |
| unitName | 34681 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34683 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34684 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34686 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34688 | 4 | — | 0470-statistics-2.js |
| plainText | 34698 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34700 | 6 | — | 0470-statistics-2.js |
| currencySign | 34707 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34714 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34720 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34722 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34725 | 1 | — | 0470-statistics-2.js |
| unitParts | 34727 | 13 | — | 0470-statistics-2.js |
| unitWords | 34741 | 1 | — | 0470-statistics-2.js |
| unitFind | 34743 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34765 | 33 | — | 0470-statistics-2.js |
| openConverter | 34800 | 5 | — | 0470-statistics-2.js |
| convertPane | 34812 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34819 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35283 | 7 | — | 0480-tools-1.js |
| toolTexts | 35295 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35308 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35317 | 4 | — | 0480-tools-1.js |
| toolMoment | 35326 | 1 | — | 0480-tools-1.js |
| toolCopy | 35327 | 1 | — | 0480-tools-1.js |
| toolKeep | 35328 | 1 | — | 0480-tools-1.js |
| toolMemo | 35330 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35331 | 1 | — | 0480-tools-1.js |
| itApi | 35332 | 8 | — | 0480-tools-1.js |
| loadCAD | 35341 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35347 | 4 | — | 0480-tools-1.js |
| cadApi | 35351 | 12 | — | 0480-tools-1.js |
| openCAD | 35363 | 4 | — | 0480-tools-1.js |
| pickCad | 35369 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35394 | 8 | — | 0480-tools-1.js |
| cadArrived | 35402 | 26 | — | 0480-tools-1.js |
| loadAR | 35429 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35432 | 4 | — | 0480-tools-1.js |
| arApi | 35438 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35445 | 3 | — | 0480-tools-1.js |
| loadTech | 35451 | 4 | — | 0480-tools-1.js |
| jsonOf | 35455 | 1 | — | 0480-tools-1.js |
| techApi | 35456 | 23 | — | 0480-tools-1.js |
| openTech | 35479 | 3 | — | 0480-tools-1.js |
| openToolLine | 35483 | 1 | — | 0480-tools-1.js |
| itKindOf | 35488 | 17 | — | 0480-tools-1.js |
| itWork | 35505 | 4 | — | 0480-tools-1.js |
| itPreview | 35510 | 8 | — | 0480-tools-1.js |
| itCommit | 35519 | 13 | — | 0480-tools-1.js |
| updateItBand | 35535 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35551 | 3 | — | 0480-tools-1.js |
| useTool | 35554 | 12 | — | 0480-tools-1.js |
| toolRow | 35566 | 5 | — | 0480-tools-1.js |
| openTools | 35572 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35642 | 2 | — | 0480-tools-1.js |
| PV | 35645 | 23 | — | 0480-tools-1.js |
| PHYS | 35670 | 146 | — | 0480-tools-1.js |
| typedSig | 35818 | 8 | — | 0480-tools-1.js |
| sigRound | 35830 | 17 | — | 0480-tools-1.js |
| unitShow | 35848 | 1 | — | 0480-tools-1.js |
| supNum | 35849 | 1 | — | 0480-tools-1.js |
| unitDim | 35852 | 8 | — | 0480-tools-1.js |
| closedExpr | 35863 | 1 | — | 0480-tools-1.js |
| physValue | 35864 | 16 | — | 0480-tools-1.js |
| physParse | 35881 | 6 | — | 0480-tools-1.js |
| physAsk | 35900 | 1 | — | 0480-tools-1.js |
| physGate | 35902 | 25 | — | 0480-tools-1.js |
| physSolve | 35927 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35979 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36176 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36177 | 1 | — | 0480-tools-1.js |
| prRng | 36180 | 5 | — | 0480-tools-1.js |
| prGcd | 36185 | 1 | — | 0480-tools-1.js |
| prQ | 36186 | 1 | — | 0480-tools-1.js |
| prQtext | 36187 | 1 | — | 0480-tools-1.js |
| prPoly | 36190 | 9 | — | 0480-tools-1.js |
| prMake | 36200 | 75 | — | 0480-tools-1.js |
| prSteps | 36276 | 1 | — | 0480-tools-1.js |
| prAsk | 36277 | 6 | — | 0480-tools-1.js |
| prAnswer | 36284 | 8 | — | 0480-tools-1.js |
| prParts | 36293 | 7 | — | 0480-tools-1.js |
| prJudge | 36301 | 23 | — | 0480-tools-1.js |
| prHint | 36325 | 11 | — | 0480-tools-1.js |
| prRedo | 36336 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36337 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36338 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36342 | 2 | — | 0480-tools-1.js |
| prIsIT | 36344 | 1 | — | 0480-tools-1.js |
| prSub | 36345 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36346 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36347 | 76 | — | 0480-tools-1.js |
| prAskIT | 36423 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36449 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36461 | 18 | — | 0480-tools-1.js |
| prHintIT | 36480 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36508 | 32 | — | 0480-tools-1.js |
| itGoName | 36656 | 6 | — | 0490-tools-2.js |
| itGo | 36662 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36667 | 23 | — | 0490-tools-2.js |
| openITIndex | 36690 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36704 | 13 | — | 0490-tools-2.js |
| prPrint | 36717 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36727 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36837 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36921 | 1 | — | 0490-tools-2.js |
| cardOf | 36930 | 1 | — | 0490-tools-2.js |
| levelName | 36931 | 1 | — | 0490-tools-2.js |
| openLearn | 36932 | 31 | — | 0490-tools-2.js |
| cardGraph | 36964 | 37 | — | 0490-tools-2.js |
| cardExample | 37005 | 18 | — | 0490-tools-2.js |
| cardSection | 37023 | 1 | — | 0490-tools-2.js |
| symLearned | 37040 | 1 | — | 0490-tools-2.js |
| symDictInto | 37041 | 25 | — | 0490-tools-2.js |
| symExample | 37070 | 7 | — | 0490-tools-2.js |
| symSlider | 37078 | 28 | — | 0490-tools-2.js |
| openSymCard | 37107 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37134 | 33 | — | 0490-tools-2.js |
| openCard | 37168 | 35 | — | 0490-tools-2.js |
| autoArgs | 37204 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37205 | 27 | — | 0490-tools-2.js |
| keyWhere | 37236 | 8 | — | 0490-tools-2.js |
| howShown | 37244 | 1 | — | 0490-tools-2.js |
| howGo | 37245 | 1 | — | 0490-tools-2.js |
| howRow | 37246 | 9 | — | 0490-tools-2.js |
| cardForLine | 37256 | 24 | — | 0490-tools-2.js |
| cardKeys | 37281 | 1 | — | 0490-tools-2.js |
| cardHow | 37286 | 7 | — | 0490-tools-2.js |
| lsE | 37294 | 1 | — | 0490-tools-2.js |
| lsS | 37295 | 1 | — | 0490-tools-2.js |
| ownText | 37297 | 1 | — | 0490-tools-2.js |
| lessonFill | 37308 | 10 | — | 0490-tools-2.js |
| prHow | 37320 | 1 | — | 0490-tools-2.js |
| unitSheet | 37323 | 10 | — | 0490-tools-2.js |
| newestLine | 37336 | 1 | — | 0490-tools-2.js |
| openToolId | 37337 | 1 | — | 0490-tools-2.js |
| open3dTry | 37339 | 7 | — | 0490-tools-2.js |
| needLine | 37346 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37347 | 36 | — | 0490-tools-2.js |
| openAppCard | 37383 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37402 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37407 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37415 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37425 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37459 | 8 | — | 0500-lists.js |
| openLists | 37467 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37491 | 2 | — | 0510-result-actions.js |
| copyActs | 37493 | 1 | — | 0510-result-actions.js |
| valueSheet | 37494 | 6 | — | 0510-result-actions.js |
| resultSheet | 37508 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37521 | 7 | — | 0510-result-actions.js |
| keepResult | 37536 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37546 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37730 | 24 | — | 0520-settings.js |
| openSettings | 37754 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37963 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38005 | 1 | — | 0520-settings.js |
| updateChips | 38006 | 12 | — | 0520-settings.js |
| fitBar | 38026 | 6 | — | 0520-settings.js |
| fitEntry | 38052 | 33 | — | 0520-settings.js |
| fieldInSight | 38087 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38097 | 10 | — | 0520-settings.js |
| precisionOther | 38108 | 6 | — | 0520-settings.js |
| cycle | 38114 | 7 | — | 0520-settings.js |
| quickNow | 38125 | 1 | — | 0520-settings.js |
| quickSheet | 38126 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38148 | 6 | — | 0520-settings.js |
| saveSettings | 38159 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38177 | 5 | — | 0530-about.js |
| shareApp | 38183 | 6 | — | 0530-about.js |
| sendFeedback | 38191 | 9 | — | 0530-about.js |
| openAbout | 38200 | 53 | — | 0530-about.js |
| loadLicenses | 38254 | 10 | — | 0530-about.js |
| openLicenses | 38264 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38293 | 1 | — | 0540-pro.js |
| proPrompt | 38299 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38336 | 5 | — | 0540-pro.js |
| openTerms | 38344 | 1 | — | 0540-pro.js |
| cautionLine | 38350 | 4 | — | 0540-pro.js |
| joinSentences | 38355 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38360 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38372 | 1 | — | 0540-pro.js |
| PRO_LINE | 38374 | 24 | — | 0540-pro.js |
| PRO_INFO | 38399 | 32 | — | 0540-pro.js |
| proFeatures | 38435 | 7 | — | 0540-pro.js |
| proIco | 38465 | 6 | — | 0540-pro.js |
| freeFeatures | 38472 | 6 | — | 0540-pro.js |
| openPro | 38478 | 7 | — | 0540-pro.js |
| proStrip | 38489 | 18 | — | 0540-pro.js |
| fillPro | 38507 | 78 | — | 0540-pro.js |
| buyPro | 38585 | 4 | — | 0540-pro.js |
| restorePro | 38589 | 5 | — | 0540-pro.js |
| proChanged | 38595 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38611 | 30 | — | 0550-export.js |
| plainNumber | 38646 | 4 | — | 0550-export.js |
| clearHistImport | 38658 | 4 | histImport | 0550-export.js |
| importHistory | 38662 | 6 | histImport | 0550-export.js |
| csvContext | 38683 | 6 | — | 0550-export.js |
| readContext | 38689 | 13 | — | 0550-export.js |
| mapSnapshot | 38702 | 1 | — | 0550-export.js |
| fitFormOk | 38707 | 1 | — | 0550-export.js |
| histArith | 38708 | 1 | — | 0550-export.js |
| histValueOk | 38709 | 1 | — | 0550-export.js |
| saysExact | 38712 | 1 | — | 0550-export.js |
| keptValueOk | 38713 | 1 | — | 0550-export.js |
| histDec | 38721 | 1 | — | 0550-export.js |
| histValueCell | 38740 | 1 | — | 0550-export.js |
| histSolFits | 38743 | 9 | — | 0550-export.js |
| histValueFits | 38755 | 21 | — | 0550-export.js |
| histToolFromFile | 38780 | 15 | — | 0550-export.js |
| exprForm | 38799 | 1 | — | 0550-export.js |
| histKeyExpr | 38800 | 1 | — | 0550-export.js |
| histFromComma | 38802 | 7 | — | 0550-export.js |
| histFromFile | 38813 | 6 | — | 0550-export.js |
| histExprFromFile | 38822 | 4 | — | 0550-export.js |
| histMinute | 38828 | 1 | — | 0550-export.js |
| histFileSame | 38841 | 23 | — | 0550-export.js |
| histAnswerKey | 38867 | 6 | — | 0550-export.js |
| histSameLine | 38876 | 2 | — | 0550-export.js |
| renumberRead | 38882 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38897 | 6 | — | 0550-export.js |
| parseHistoryFile | 38904 | 102 | — | 0550-export.js |
| histCsvKey | 39032 | 1 | — | 0550-export.js |
| readHistoryFile | 39041 | 85 | histPinned | 0550-export.js |
| historyFileText | 39130 | 1 | — | 0550-export.js |
| exportHistory | 39133 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39157 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39162 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39170 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39180 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39186 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39195 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39213 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39243 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39266 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39278 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39289 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39330 | 7 | — | 0570-back-pause.js |
| resetKeys | 39341 | 5 | — | 0570-back-pause.js |
| resetSheet | 39346 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39371 | 12 | — | 0570-back-pause.js |
| undoReady | 39385 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39389 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39391 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39394 | 7 | — | 0570-back-pause.js |
| resetAll | 39401 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39431 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39440 | 23 | — | 0570-back-pause.js |
| defsOf | 39463 | 1 | — | 0570-back-pause.js |
| namesGone | 39465 | 10 | — | 0570-back-pause.js |
| putBackLater | 39478 | 7 | — | 0570-back-pause.js |
| lostSheet | 39487 | 10 | — | 0570-back-pause.js |
| resetUndo | 39497 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39558 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39567 | 4 | — | 0570-back-pause.js |
| plainObj | 39571 | 1 | — | 0570-back-pause.js |
| keptInner | 39573 | 1 | — | 0570-back-pause.js |
| nameOk | 39575 | 1 | — | 0570-back-pause.js |
| textOk | 39576 | 1 | — | 0570-back-pause.js |
| defVarOk | 39577 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39578 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39581 | 2 | — | 0570-back-pause.js |
| backupValue | 39584 | 57 | — | 0570-back-pause.js |
| backupCheck | 39644 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39693 | 4 | — | 0570-back-pause.js |
| utf8Size | 39718 | 10 | — | 0570-back-pause.js |
| megabytes | 39728 | 1 | — | 0570-back-pause.js |
| groupedInt | 39729 | 1 | — | 0570-back-pause.js |
| backupOver | 39731 | 35 | — | 0570-back-pause.js |
| backupData | 39767 | 24 | — | 0570-back-pause.js |
| backupExport | 39791 | 31 | — | 0570-back-pause.js |
| backupSaved | 39823 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39837 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39855 | 13 | — | 0570-back-pause.js |
| backupArrived | 39869 | 7 | — | 0570-back-pause.js |
| backupSheet | 39877 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39907 | 1 | — | 0570-back-pause.js |
| defineEach | 39909 | 13 | — | 0570-back-pause.js |
| backupApply | 39922 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39973 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39974 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40007 | 3 | — | 0580-boot.js |
| activeSkin | 40010 | 1 | — | 0580-boot.js |
| skinFace | 40012 | 6 | — | 0580-boot.js |
| openSettingAt | 40019 | 8 | — | 0580-boot.js |
| openThemes | 40028 | 5 | — | 0580-boot.js |
| closeSkinTip | 40038 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40039 | 21 | skinTip | 0580-boot.js |
| tellBars | 40063 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40073 | 7 | — | 0580-boot.js |
| addKeyHint | 40081 | 4 | — | 0580-boot.js |
| syncKeyHints | 40085 | 6 | — | 0580-boot.js |
| fitKeyHints | 40093 | 13 | — | 0580-boot.js |
| applyTheme | 40107 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40138 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40163 | 18 | — | 0580-boot.js |
| chooseLanguage | 40184 | 5 | — | 0580-boot.js |
| langAutoLabel | 40190 | 5 | — | 0580-boot.js |
| langAutoNote | 40195 | 1 | — | 0580-boot.js |
| setLanguage | 40196 | 27 | — | 0580-boot.js |
| laterScript | 40252 | 23 | — | 0580-boot.js |
| holdTaps | 40277 | 18 | — | 0580-boot.js |
| readKatex | 40296 | 19 | — | 0580-boot.js |
| wordsMoved | 40319 | 7 | — | 0580-boot.js |
| afterStart | 40326 | 1 | — | 0580-boot.js |
| boot | 40327 | 38 | — | 0580-boot.js |
| startEngine | 40367 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40369 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40416 | 7 | — | 0580-boot.js |
