# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,403、ページの関数の一番上の関数 1,855、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25224 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33847 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32842 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26667 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6025 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34772 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30423 | 257 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24968 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28134 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15235 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27340 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37708 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18673 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24053 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10035 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21357 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35932 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23046 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22129 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18896 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12589 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23845 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32435 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28581 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19460 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35623 | 146 | tools | 0480-tools-1.js |
| revShells | 18152 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18416 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5323 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15964 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12760 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2950 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1962 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1783 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11779 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1969 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2483 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28762 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9153 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28905 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32714 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1966 | 65 | 2 | keepLine, releaseKept |
| histSel | 1943 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1971 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13966 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1945 | 5 | 2 | memAdd, memOp |
| backupTip | 39926 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1943 | 4 | 2 | closeNews, showNews |
| fromBand | 1972 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5947 | 4 | 2 | commit, commitWork |
| stopping | 5947 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39991 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1971 | 2 | 2 | liveCell, liveCellOff |
| refitT | 971 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1057 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3764 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5947 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13274 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13966 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38609 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39231 | 1 | 2 | fileSaved, saveText |
| S | 1020 | 80 | 1 | openSettings |
| NF | 1089 | 46 | 1 | applyNumFmt |
| commaMode | 1089 | 32 | 1 | applyNumFmt |
| engineReady | 3764 | 13 | 1 | tryEngine |
| ansNos | 1801 | 10 | 1 | setAnsNos |
| PRO | 1341 | 6 | 1 | proChanged |
| dualKeys | 2483 | 6 | 1 | applyDualKeys |
| rpnKeys | 2436 | 5 | 1 | buildKeypad |
| digitsSeen | 29832 | 4 | 1 | digitsMark |
| histQuery | 1943 | 3 | 1 | closeHistSearch |
| liveRes | 1970 | 3 | 1 | showPreview |
| histReveal | 1975 | 3 | 1 | revealHistLine |
| histTouching | 1985 | 3 | 1 | histTouchEnd |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 38121 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2597 | 2 | 1 | progBand |
| rpnEl | 2797 | 2 | 1 | rpnPaint |
| previewTimer | 3764 | 2 | 1 | exprChanged |
| busyTimer | 5947 | 2 | 1 | commitWork |
| flashTimer | 6318 | 2 | 1 | flashRecorded |
| iRad | 16379 | 2 | 1 | computeCurveSolid |
| engineError | 38121 | 2 | 1 | tryEngine |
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
| pasteValue | 7732 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7740 | 10 | — | 0110-giac-2.js |
| pastedValues | 7751 | 7 | — | 0110-giac-2.js |
| pastedCells | 7759 | 8 | — | 0110-giac-2.js |
| pasteText | 7769 | 6 | — | 0110-giac-2.js |
| clipApi | 7778 | 1 | — | 0110-giac-2.js |
| clipShow | 7781 | 4 | — | 0110-giac-2.js |
| clipLook | 7785 | 8 | — | 0110-giac-2.js |
| clipPaste | 7793 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7806 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7875 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7884 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7913 | 27 | — | 0110-giac-2.js |
| parseBlock | 7941 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7955 | 21 | — | 0110-giac-2.js |
| formPaste | 7976 | 28 | — | 0110-giac-2.js |
| splitTop | 8006 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8017 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8060 | 9 | — | 0110-giac-2.js |
| hasX | 8075 | 1 | — | 0110-giac-2.js |
| r6 | 8076 | 1 | — | 0110-giac-2.js |
| eqVars | 8077 | 4 | — | 0110-giac-2.js |
| formGraphable | 8081 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8101 | 12 | — | 0110-giac-2.js |
| around | 8113 | 1 | — | 0110-giac-2.js |
| pairText | 8115 | 1 | — | 0110-giac-2.js |
| formGraph | 8116 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8200 | 11 | — | 0120-giac-3.js |
| plotSystem | 8212 | 15 | — | 0120-giac-3.js |
| matrixRows | 8238 | 15 | — | 0120-giac-3.js |
| graphRoute | 8253 | 39 | — | 0120-giac-3.js |
| graphOf | 8292 | 23 | — | 0120-giac-3.js |
| graphLabel | 8316 | 2 | — | 0120-giac-3.js |
| plottable | 8323 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8335 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8352 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8362 | 1 | — | 0120-giac-3.js |
| beforeClose | 8364 | 4 | — | 0120-giac-3.js |
| selectBox | 8370 | 17 | — | 0120-giac-3.js |
| firstPart | 8389 | 1 | — | 0120-giac-3.js |
| referenceParts | 8403 | 1 | — | 0120-giac-3.js |
| referenceText | 8404 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8405 | 1 | — | 0120-giac-3.js |
| lineRefs | 8407 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8408 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8435 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8457 | 1 | — | 0120-giac-3.js |
| asValue | 8460 | 1 | — | 0120-giac-3.js |
| refsPut | 8462 | 23 | — | 0120-giac-3.js |
| putAns | 8491 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8502 | 1 | — | 0120-giac-3.js |
| isOwnName | 8513 | 1 | — | 0120-giac-3.js |
| ansApart | 8514 | 1 | — | 0120-giac-3.js |
| ansFixed | 8515 | 12 | — | 0120-giac-3.js |
| ansNot | 8527 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8542 | 1 | — | 0120-giac-3.js |
| hasConstant | 8575 | 4 | — | 0120-giac-3.js |
| madeFunction | 8580 | 1 | — | 0120-giac-3.js |
| rowValue | 8582 | 10 | — | 0120-giac-3.js |
| wrapValue | 8597 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8600 | 7 | — | 0120-giac-3.js |
| roundHowText | 8608 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8614 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8620 | 1 | — | 0120-giac-3.js |
| sureZeros | 8625 | 6 | — | 0120-giac-3.js |
| endsOf | 8632 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8636 | 1 | — | 0120-giac-3.js |
| farFrom | 8638 | 8 | — | 0120-giac-3.js |
| halfUlp | 8647 | 1 | — | 0120-giac-3.js |
| keptValue | 8655 | 11 | — | 0120-giac-3.js |
| applyUnc | 8668 | 1 | — | 0120-giac-3.js |
| settlePM | 8673 | 1 | — | 0120-giac-3.js |
| settleUnc | 8678 | 24 | — | 0120-giac-3.js |
| pmRight | 8719 | 1 | — | 0120-giac-3.js |
| lossKind | 8720 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8735 | 1 | — | 0120-giac-3.js |
| lossFound | 8739 | 18 | — | 0120-giac-3.js |
| settleLoss | 8759 | 35 | — | 0120-giac-3.js |
| lossPreview | 8796 | 6 | — | 0120-giac-3.js |
| decParts | 8804 | 1 | — | 0120-giac-3.js |
| sigDigits | 8806 | 1 | — | 0120-giac-3.js |
| roundSig | 8808 | 1 | — | 0120-giac-3.js |
| decAgree | 8810 | 1 | — | 0120-giac-3.js |
| curPrecision | 8812 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8816 | 1 | — | 0120-giac-3.js |
| ansBack | 8832 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8849 | 1 | — | 0120-giac-3.js |
| bigGet | 8855 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8858 | 1 | — | 0120-giac-3.js |
| bigTried | 8859 | 1 | — | 0120-giac-3.js |
| hpGet | 8860 | 1 | — | 0120-giac-3.js |
| selUnc | 8864 | 5 | — | 0120-giac-3.js |
| lineUsable | 8870 | 1 | — | 0120-giac-3.js |
| refApprox | 8872 | 7 | — | 0120-giac-3.js |
| refineRefs | 8883 | 36 | — | 0120-giac-3.js |
| askExact | 8929 | 8 | — | 0120-giac-3.js |
| askValue | 8937 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8953 | 23 | — | 0120-giac-3.js |
| knowSure | 8978 | 26 | — | 0120-giac-3.js |
| sureRefs | 9005 | 6 | — | 0120-giac-3.js |
| lineAgain | 9016 | 1 | — | 0120-giac-3.js |
| ungrouped | 9017 | 1 | — | 0120-giac-3.js |
| bigExact | 9018 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9059 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9071 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9077 | 4 | — | 0120-giac-3.js |
| insertResult | 9082 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9120 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9129 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9131 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9137 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9138 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9146 | 1 | — | 0120-giac-3.js |
| renderHistory | 9154 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9193 | 6 | — | 0120-giac-3.js |
| drawOlder | 9199 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9216 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9220 | 12 | — | 0120-giac-3.js |
| seenExpr | 9233 | 1 | — | 0120-giac-3.js |
| historyItem | 9235 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9300 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9326 | 16 | — | 0120-giac-3.js |
| oneItems | 9349 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9350 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9351 | 11 | — | 0120-giac-3.js |
| oneLines | 9362 | 19 | — | 0120-giac-3.js |
| edgeFade | 9383 | 6 | — | 0120-giac-3.js |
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

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11800 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11807 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11808 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11820 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11821 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11822 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11823 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11829 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11858 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11865 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11877 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11886 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11902 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11956 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11997 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12006 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12015 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12024 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12034 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12050 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12058 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12064 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12080 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12084 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12096 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12097 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12099 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12102 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12108 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12124 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12125 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12127 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12134 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12155 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12166 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12177 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12200 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12210 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12220 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12227 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12235 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12236 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12285 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12289 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12301 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12355 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12367 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12385 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12386 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12387 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12387 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12387 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12391 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12402 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12403 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12409 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12426 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12433 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12444 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12452 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12480 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12482 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12496 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12511 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12544 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12558 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12565 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12566 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12584 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12589 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12752 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12763 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12781 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12790 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12811 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12817 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12838 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12844 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12854 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12869 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12902 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12907 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12946 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12974 | 4 | — | 0150-a-line-of-the.js |
| layers | 12978 | 18 | — | 0150-a-line-of-the.js |
| panel | 12998 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 13043 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13118 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13149 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13166 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13217 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13247 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13275 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13280 | 14 | — | 0160-examples.js |
| runStarter | 13294 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13304 | 1 | — | 0160-examples.js |
| useExample | 13446 | 4 | — | 0160-examples.js |
| openExamples | 13450 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13486 | 8 | — | 0170-catalogs.js |
| readCatalog | 13508 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13578 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13586 | 7 | — | 0170-catalogs.js |
| catName | 13634 | 1 | — | 0170-catalogs.js |
| openCatalog | 13804 | 67 | — | 0170-catalogs.js |
| localName | 13876 | 8 | — | 0170-catalogs.js |
| catalogRow | 13884 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 13926 | 6 | — | 0170-catalogs.js |
| argSep | 13934 | 1 | — | 0170-catalogs.js |
| syntaxText | 13935 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13946 | 4 | — | 0170-catalogs.js |
| useItem | 13950 | 5 | — | 0170-catalogs.js |
| unitText | 13993 | 5 | — | 0170-catalogs.js |
| loadSugData | 13998 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14005 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14033 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14049 | 15 | — | 0170-catalogs.js |
| unitsIn | 14066 | 14 | — | 0170-catalogs.js |
| unitNote | 14080 | 1 | — | 0170-catalogs.js |
| conversionChips | 14120 | 13 | — | 0170-catalogs.js |
| nameChips | 14135 | 40 | — | 0170-catalogs.js |
| ownChips | 14176 | 7 | — | 0170-catalogs.js |
| unitCategory | 14184 | 4 | — | 0170-catalogs.js |
| showSuggest | 14188 | 11 | — | 0170-catalogs.js |
| applySuggest | 14200 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14226 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14268 | 62 | — | 0170-catalogs.js |
| argContext | 14336 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14354 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14391 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14425 | 1 | — | 0180-plot.js |
| topParts | 14427 | 12 | — | 0180-plot.js |
| topEquals | 14440 | 9 | — | 0180-plot.js |
| polarText | 14450 | 1 | — | 0180-plot.js |
| lineItems | 14452 | 28 | — | 0180-plot.js |
| equal2dKey | 14484 | 1 | — | 0180-plot.js |
| equal2dFor | 14485 | 9 | — | 0180-plot.js |
| plotItems | 14494 | 7 | — | 0180-plot.js |
| itemDefines | 14504 | 1 | — | 0180-plot.js |
| boxKind | 14519 | 1 | — | 0180-plot.js |
| tRange | 14521 | 1 | — | 0180-plot.js |
| sampleCurve | 14523 | 28 | — | 0180-plot.js |
| marchCells | 14553 | 48 | — | 0180-plot.js |
| gridAxis | 14601 | 1 | — | 0180-plot.js |
| computeImplicit | 14603 | 50 | — | 0180-plot.js |
| implicitWindow | 14654 | 8 | — | 0180-plot.js |
| shownExpr | 14665 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14677 | 1 | — | 0190-sliders.js |
| fkLetters | 14680 | 4 | — | 0190-sliders.js |
| sliderLetters | 14684 | 10 | — | 0190-sliders.js |
| withSliders | 14695 | 4 | — | 0190-sliders.js |
| sliderOf | 14702 | 9 | — | 0190-sliders.js |
| sliderSet | 14711 | 5 | — | 0190-sliders.js |
| sliderValues | 14716 | 5 | — | 0190-sliders.js |
| sliderShown | 14721 | 1 | — | 0190-sliders.js |
| sliderBox | 14724 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14852 | 22 | — | 0190-sliders.js |
| sliderGif | 14876 | 39 | — | 0190-sliders.js |
| frameWithBand | 14916 | 12 | — | 0190-sliders.js |
| closedCurve | 14930 | 6 | — | 0190-sliders.js |
| selfCrossings | 14942 | 35 | — | 0190-sliders.js |
| crossesItself | 14977 | 40 | — | 0190-sliders.js |
| polarCover | 15026 | 42 | — | 0190-sliders.js |
| overlapShare | 15068 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15108 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15139 | 1 | — | 0190-sliders.js |
| curveValue | 15140 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15161 | 23 | — | 0190-sliders.js |
| computeCurves | 15184 | 12 | — | 0190-sliders.js |
| curvesBox | 15197 | 8 | — | 0190-sliders.js |
| drawCurves | 15205 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15225 | 10 | — | 0190-sliders.js |
| openPlot | 15235 | 213 | — | 0190-sliders.js |
| openPlotWith | 15456 | 30 | — | 0190-sliders.js |
| askEngine | 15491 | 4 | — | 0190-sliders.js |
| askNumber | 15500 | 4 | — | 0190-sliders.js |
| askText | 15506 | 1 | — | 0190-sliders.js |
| withoutC | 15510 | 8 | — | 0190-sliders.js |
| applyPending | 15519 | 45 | — | 0190-sliders.js |
| compute | 15578 | 100 | — | 0190-sliders.js |
| autoView | 15678 | 58 | — | 0190-sliders.js |
| ctlRoom | 15737 | 4 | — | 0190-sliders.js |
| withoutRoom | 15742 | 5 | — | 0190-sliders.js |
| gifRoom | 15748 | 5 | — | 0190-sliders.js |
| niceStep | 15753 | 6 | — | 0190-sliders.js |
| fmt | 15760 | 7 | — | 0190-sliders.js |
| gridValues | 15769 | 8 | — | 0190-sliders.js |
| viewOk | 15778 | 4 | — | 0190-sliders.js |
| draw | 15782 | 108 | — | 0190-sliders.js |
| gripX | 15892 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15893 | 28 | — | 0190-sliders.js |
| shortValue | 15923 | 10 | — | 0190-sliders.js |
| zoom | 15933 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15964 | 134 | — | 0190-sliders.js |
| showPoint | 16098 | 22 | — | 0190-sliders.js |
| setItems | 16121 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16153 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16201 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16202 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16207 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16226 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16230 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16231 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16246 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16275 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16289 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16314 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16389 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16401 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16415 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16421 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16430 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16456 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16474 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16498 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16510 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16524 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16532 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16552 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16575 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16583 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16585 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16599 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16625 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16627 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16633 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16657 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16677 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16700 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16706 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16714 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16736 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16767 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16773 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16783 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16815 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16835 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16837 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16847 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16865 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16873 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16882 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16912 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16924 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16937 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16939 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16944 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16950 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16951 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16953 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16954 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16961 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16971 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16979 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17031 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17052 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17057 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17065 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17080 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17112 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17181 | 65 | — | 0230-area.js |
| syncAreaBox | 17247 | 8 | — | 0230-area.js |
| setAreaOpen | 17257 | 11 | — | 0230-area.js |
| revToggled | 17270 | 11 | — | 0230-area.js |
| revFailed | 17289 | 6 | — | 0230-area.js |
| revLit | 17295 | 1 | — | 0230-area.js |
| revTo3d | 17296 | 25 | — | 0230-area.js |
| revHint | 17323 | 13 | — | 0230-area.js |
| revReady | 17338 | 7 | — | 0230-area.js |
| buildShapes | 17349 | 27 | — | 0230-area.js |
| buildShapes2d | 17376 | 1 | — | 0230-area.js |
| drawShape2d | 17379 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17391 | 23 | — | 0230-area.js |
| areaG | 17414 | 1 | — | 0230-area.js |
| areaTyped | 17418 | 1 | — | 0230-area.js |
| areaPairChanged | 17419 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17491 | 16 | — | 0230-area.js |
| findCrossings | 17511 | 52 | — | 0230-area.js |
| crossingsOver | 17566 | 12 | — | 0230-area.js |
| placeDigits | 17581 | 1 | — | 0230-area.js |
| short | 17582 | 1 | — | 0230-area.js |
| splitRoots | 17584 | 8 | — | 0230-area.js |
| computeArea | 17595 | 12 | — | 0230-area.js |
| areaNotDrawn | 17608 | 10 | — | 0230-area.js |
| areaKey | 17619 | 4 | — | 0230-area.js |
| showAreaMode | 17623 | 7 | — | 0230-area.js |
| setAreaMode | 17630 | 11 | — | 0230-area.js |
| revealArea | 17642 | 9 | — | 0230-area.js |
| computeAreaOnly | 17652 | 95 | — | 0230-area.js |
| seriesY | 17749 | 11 | — | 0230-area.js |
| drawArea | 17760 | 88 | — | 0230-area.js |
| fmtK | 17849 | 5 | — | 0230-area.js |
| revState | 17855 | 4 | — | 0230-area.js |
| revUndoable | 17859 | 12 | — | 0230-area.js |
| revRestore | 17871 | 7 | — | 0230-area.js |
| revOpen | 17879 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17898 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17899 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17901 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17906 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17918 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17921 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17934 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17949 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17998 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18005 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18012 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18023 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18046 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18067 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18081 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18091 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18095 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18150 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18152 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18298 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18325 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18416 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18562 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18594 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18607 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18623 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18624 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18626 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18638 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18651 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18658 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18662 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18673 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18879 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18896 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19062 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19080 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19083 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19107 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19127 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19134 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19159 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19172 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19238 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19351 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19386 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19399 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19429 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19451 | 1 | — | 0260-volume.js |
| shapeTo3d | 19453 | 7 | — | 0260-volume.js |
| buildVolume3d | 19460 | 147 | — | 0260-volume.js |
| volumeAuto | 19609 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19621 | 7 | — | 0260-volume.js |
| drawSphere | 19630 | 26 | — | 0260-volume.js |
| clearVolume | 19657 | 8 | — | 0260-volume.js |
| setVolumeShade | 19667 | 15 | — | 0260-volume.js |
| solidNow | 19690 | 7 | — | 0260-volume.js |
| showSolidValues | 19697 | 17 | — | 0260-volume.js |
| solidRefresh | 19715 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19720 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19727 | 30 | — | 0260-volume.js |
| volumeSetup | 19758 | 10 | — | 0260-volume.js |
| realRegion | 19778 | 10 | — | 0260-volume.js |
| findRealRegion | 19788 | 58 | — | 0260-volume.js |
| signChanges | 19847 | 9 | — | 0260-volume.js |
| polar | 19856 | 1 | — | 0260-volume.js |
| regionExpr | 19859 | 6 | — | 0260-volume.js |
| regionNumeric | 19867 | 10 | — | 0260-volume.js |
| regionDigits | 19878 | 1 | — | 0260-volume.js |
| regionExact | 19884 | 1 | — | 0260-volume.js |
| regionIntegral | 19887 | 8 | — | 0260-volume.js |
| aboutValue | 19896 | 1 | — | 0260-volume.js |
| computeVolume | 19899 | 32 | — | 0260-volume.js |
| encOffer | 19934 | 9 | — | 0260-volume.js |
| computeSurface | 19945 | 71 | — | 0260-volume.js |
| encD | 20039 | 1 | — | 0260-volume.js |
| encGrid | 20041 | 5 | — | 0260-volume.js |
| encParts | 20047 | 22 | — | 0260-volume.js |
| encEdge | 20071 | 14 | — | 0260-volume.js |
| nearSimples | 20086 | 12 | — | 0260-volume.js |
| nearSimple | 20098 | 1 | — | 0260-volume.js |
| shiftSq | 20100 | 1 | — | 0260-volume.js |
| encValues | 20102 | 1 | — | 0260-volume.js |
| encRound | 20104 | 39 | — | 0260-volume.js |
| encRect | 20145 | 33 | — | 0260-volume.js |
| encSum | 20180 | 28 | — | 0260-volume.js |
| encNumeric | 20210 | 6 | — | 0260-volume.js |
| encText | 20217 | 12 | — | 0260-volume.js |
| encExpr | 20231 | 13 | — | 0260-volume.js |
| encIntegral | 20246 | 20 | — | 0260-volume.js |
| encRegion | 20269 | 34 | — | 0260-volume.js |
| computeEnclosed | 20304 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20394 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20395 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20408 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20420 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20441 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20443 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20543 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20616 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20633 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20633 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20635 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20643 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20658 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20666 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20672 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20707 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20717 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20729 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20813 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20819 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20828 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20907 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20909 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20918 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20943 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20974 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21040 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21060 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21073 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21084 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21085 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21091 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21149 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21150 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21150 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21151 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21152 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21153 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21154 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21191 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21205 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21206 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21212 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21236 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21245 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21280 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21287 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21290 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21297 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21315 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21322 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21350 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21356 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21357 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21547 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21560 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21610 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21618 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21634 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21668 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21686 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21687 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21694 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21700 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21712 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21717 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21732 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21751 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21772 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21822 | 10 | — | 0290-3d-plot-1.js |
| labText | 21833 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21836 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21837 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21848 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21863 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21868 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21887 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21902 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21931 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21933 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21935 | 1 | — | 0290-3d-plot-1.js |
| digits | 21937 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21947 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21951 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21958 | 29 | — | 0290-3d-plot-1.js |
| digText | 21988 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21997 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21999 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22001 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22005 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22017 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22097 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22106 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22122 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22129 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22304 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22331 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22360 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22381 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22393 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22406 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22419 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22477 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22480 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22509 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22587 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22618 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22659 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22704 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22711 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22717 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22726 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22731 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22737 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22738 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22739 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22743 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22744 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22745 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22753 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22805 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22829 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22886 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22916 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22949 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22973 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22980 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23039 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23046 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23257 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23276 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23319 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23322 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23323 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23325 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23329 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23335 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23450 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23499 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23519 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23654 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23667 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23724 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23845 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24010 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24053 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24254 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24275 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24277 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24288 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24307 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24338 | 1 | — | 0310-3d-plot-3.js |
| pp | 24340 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24343 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24350 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24360 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24367 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24405 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24445 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24453 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24460 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24490 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24492 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24499 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24516 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24530 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24605 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24720 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24790 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24819 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24872 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24897 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24956 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24968 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25220 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25224 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26013 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26026 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26047 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26078 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26298 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26299 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26301 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26310 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26311 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26315 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26323 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26324 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26330 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26341 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26342 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26355 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26388 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26402 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26422 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26444 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26467 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26487 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26504 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26509 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26515 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26529 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26530 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26555 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26581 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26595 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26620 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26630 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26640 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26667 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27214 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27220 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27224 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27225 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27226 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27232 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27251 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27309 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27313 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27319 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27327 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27340 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27554 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27611 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27614 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27617 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27618 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27619 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27645 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27652 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27664 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27673 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27693 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27716 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27722 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27726 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27745 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27783 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27827 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27861 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27863 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27864 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27870 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27872 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27884 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27897 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27909 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27920 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27939 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27952 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27974 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27981 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27993 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27998 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28043 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28071 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28086 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28134 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28382 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28407 | 14 | — | 0380-user-definitions.js |
| noteNames | 28422 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28441 | 8 | — | 0380-user-definitions.js |
| noArgument | 28450 | 1 | — | 0380-user-definitions.js |
| savedForm | 28452 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28457 | 30 | — | 0380-user-definitions.js |
| renameDef | 28491 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28502 | 5 | — | 0380-user-definitions.js |
| defsNow | 28558 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28564 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28580 | 1 | — | 0380-user-definitions.js |
| openDefs | 28581 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28736 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28744 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28763 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28798 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28809 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28810 | 5 | — | 0400-history-search-selection.js |
| againFor | 28818 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28825 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28832 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28842 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28846 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28894 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28906 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28927 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28939 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28952 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28965 | 1 | — | 0400-history-search-selection.js |
| selParts | 28969 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28978 | 46 | — | 0400-history-search-selection.js |
| selKey | 29029 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29030 | 26 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29057 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29086 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29094 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29123 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29130 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29144 | 15 | — | 0400-history-search-selection.js |
| putSum | 29160 | 37 | — | 0400-history-search-selection.js |
| selMore | 29197 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29235 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29240 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29252 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29253 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29269 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29278 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29316 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29330 | 7 | — | 0410-memory-keys.js |
| showMemory | 29337 | 12 | — | 0410-memory-keys.js |
| memOp | 29355 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29375 | 1 | — | 0410-memory-keys.js |
| memRecall | 29384 | 3 | — | 0410-memory-keys.js |
| memAdd | 29389 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29464 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29475 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29480 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29495 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29513 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29528 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29545 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29550 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29567 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29577 | 5 | — | 0420-what-is-new.js |
| CARDS | 29584 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29596 | 5 | — | 0420-what-is-new.js |
| closeNews | 29603 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29604 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29648 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29671 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29672 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29675 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29686 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29688 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29716 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29722 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29730 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29735 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29745 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29795 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29797 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29813 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29823 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29833 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29841 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29843 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29864 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29886 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29904 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29913 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29930 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29933 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29939 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29948 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29958 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29969 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29994 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29998 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30005 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30026 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30027 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30041 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30047 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30053 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30068 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30172 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30179 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30207 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30213 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30222 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30229 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30236 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30242 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30247 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30252 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30253 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30254 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30263 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30268 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30279 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30286 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30310 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30313 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30327 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30328 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30337 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30368 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30378 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30383 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30386 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30389 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30393 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30404 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30423 | 257 | — | 0440-everyday-calculations.js |
| showTable | 30682 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30699 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30701 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30709 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30713 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30720 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30729 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30736 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30743 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30766 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30767 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30773 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30777 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30789 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30803 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30867 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 30900 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30901 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 30990 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31007 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31012 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31018 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31056 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31058 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31060 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31063 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31070 | 1 | — | 0440-everyday-calculations.js |
| grown | 31073 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31078 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31192 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31194 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31234 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31241 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31243 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31244 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31246 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31246 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31248 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31250 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31253 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31257 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31257 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31259 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31260 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31261 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31263 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31265 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31278 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31282 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31283 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31287 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31347 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31355 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31362 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31377 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31466 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31565 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31639 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31690 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31767 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31811 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31821 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31883 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31890 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31892 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31912 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31913 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31914 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31916 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31919 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31920 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31966 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31981 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31985 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31991 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31997 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32044 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32060 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32062 | 5 | — | 0460-statistics-1.js |
| statNum | 32068 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32083 | 5 | — | 0460-statistics-1.js |
| statVal | 32092 | 4 | — | 0460-statistics-1.js |
| statPlain | 32104 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32115 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32127 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32139 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32152 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32159 | 4 | — | 0460-statistics-1.js |
| statMedian | 32169 | 1 | — | 0460-statistics-1.js |
| statSum | 32173 | 5 | — | 0460-statistics-1.js |
| statDevs | 32180 | 4 | — | 0460-statistics-1.js |
| statOne | 32185 | 17 | — | 0460-statistics-1.js |
| allSame | 32205 | 1 | — | 0460-statistics-1.js |
| statLine | 32208 | 17 | — | 0460-statistics-1.js |
| statR2 | 32228 | 9 | — | 0460-statistics-1.js |
| statModels | 32238 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32363 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32377 | 1 | — | 0460-statistics-1.js |
| notePut | 32378 | 1 | — | 0460-statistics-1.js |
| noteSum | 32379 | 1 | — | 0460-statistics-1.js |
| cellPut | 32382 | 1 | — | 0460-statistics-1.js |
| cellSum | 32383 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32384 | 21 | — | 0460-statistics-1.js |
| slipKey | 32433 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32435 | 155 | — | 0460-statistics-1.js |
| importDecode | 32607 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32625 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32646 | 7 | — | 0460-statistics-1.js |
| importParse | 32654 | 33 | — | 0460-statistics-1.js |
| importFailText | 32687 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32701 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32716 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32792 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32816 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32822 | 2 | — | 0460-statistics-1.js |
| noteWord | 32826 | 1 | — | 0460-statistics-1.js |
| noteUses | 32828 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32842 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33555 | 9 | — | 0470-statistics-2.js |
| DISTS | 33565 | 7 | — | 0470-statistics-2.js |
| distCheck | 33574 | 7 | — | 0470-statistics-2.js |
| distPdf | 33582 | 14 | — | 0470-statistics-2.js |
| distMoments | 33617 | 7 | — | 0470-statistics-2.js |
| distRange | 33624 | 8 | — | 0470-statistics-2.js |
| distExpr | 33638 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33653 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33673 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33716 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33744 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33760 | 8 | — | 0470-statistics-2.js |
| tickNum | 33768 | 1 | — | 0470-statistics-2.js |
| binStep | 33772 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33783 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33785 | 1 | — | 0470-statistics-2.js |
| statsNow | 33791 | 1 | — | 0470-statistics-2.js |
| statsWith | 33798 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33810 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33833 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33847 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34603 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34609 | 5 | — | 0470-statistics-2.js |
| unitKind | 34627 | 1 | — | 0470-statistics-2.js |
| convUnits | 34630 | 1 | — | 0470-statistics-2.js |
| unitShort | 34632 | 1 | — | 0470-statistics-2.js |
| unitName | 34634 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34636 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34637 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34639 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34641 | 4 | — | 0470-statistics-2.js |
| plainText | 34651 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34653 | 6 | — | 0470-statistics-2.js |
| currencySign | 34660 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34667 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34673 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34675 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34678 | 1 | — | 0470-statistics-2.js |
| unitParts | 34680 | 13 | — | 0470-statistics-2.js |
| unitWords | 34694 | 1 | — | 0470-statistics-2.js |
| unitFind | 34696 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34718 | 33 | — | 0470-statistics-2.js |
| openConverter | 34753 | 5 | — | 0470-statistics-2.js |
| convertPane | 34765 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34772 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35236 | 7 | — | 0480-tools-1.js |
| toolTexts | 35248 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35261 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35270 | 4 | — | 0480-tools-1.js |
| toolMoment | 35279 | 1 | — | 0480-tools-1.js |
| toolCopy | 35280 | 1 | — | 0480-tools-1.js |
| toolKeep | 35281 | 1 | — | 0480-tools-1.js |
| toolMemo | 35283 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35284 | 1 | — | 0480-tools-1.js |
| itApi | 35285 | 8 | — | 0480-tools-1.js |
| loadCAD | 35294 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35300 | 4 | — | 0480-tools-1.js |
| cadApi | 35304 | 12 | — | 0480-tools-1.js |
| openCAD | 35316 | 4 | — | 0480-tools-1.js |
| pickCad | 35322 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35347 | 8 | — | 0480-tools-1.js |
| cadArrived | 35355 | 26 | — | 0480-tools-1.js |
| loadAR | 35382 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35385 | 4 | — | 0480-tools-1.js |
| arApi | 35391 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35398 | 3 | — | 0480-tools-1.js |
| loadTech | 35404 | 4 | — | 0480-tools-1.js |
| jsonOf | 35408 | 1 | — | 0480-tools-1.js |
| techApi | 35409 | 23 | — | 0480-tools-1.js |
| openTech | 35432 | 3 | — | 0480-tools-1.js |
| openToolLine | 35436 | 1 | — | 0480-tools-1.js |
| itKindOf | 35441 | 17 | — | 0480-tools-1.js |
| itWork | 35458 | 4 | — | 0480-tools-1.js |
| itPreview | 35463 | 8 | — | 0480-tools-1.js |
| itCommit | 35472 | 13 | — | 0480-tools-1.js |
| updateItBand | 35488 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35504 | 3 | — | 0480-tools-1.js |
| useTool | 35507 | 12 | — | 0480-tools-1.js |
| toolRow | 35519 | 5 | — | 0480-tools-1.js |
| openTools | 35525 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35595 | 2 | — | 0480-tools-1.js |
| PV | 35598 | 23 | — | 0480-tools-1.js |
| PHYS | 35623 | 146 | — | 0480-tools-1.js |
| typedSig | 35771 | 8 | — | 0480-tools-1.js |
| sigRound | 35783 | 17 | — | 0480-tools-1.js |
| unitShow | 35801 | 1 | — | 0480-tools-1.js |
| supNum | 35802 | 1 | — | 0480-tools-1.js |
| unitDim | 35805 | 8 | — | 0480-tools-1.js |
| closedExpr | 35816 | 1 | — | 0480-tools-1.js |
| physValue | 35817 | 16 | — | 0480-tools-1.js |
| physParse | 35834 | 6 | — | 0480-tools-1.js |
| physAsk | 35853 | 1 | — | 0480-tools-1.js |
| physGate | 35855 | 25 | — | 0480-tools-1.js |
| physSolve | 35880 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35932 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36129 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36130 | 1 | — | 0480-tools-1.js |
| prRng | 36133 | 5 | — | 0480-tools-1.js |
| prGcd | 36138 | 1 | — | 0480-tools-1.js |
| prQ | 36139 | 1 | — | 0480-tools-1.js |
| prQtext | 36140 | 1 | — | 0480-tools-1.js |
| prPoly | 36143 | 9 | — | 0480-tools-1.js |
| prMake | 36153 | 75 | — | 0480-tools-1.js |
| prSteps | 36229 | 1 | — | 0480-tools-1.js |
| prAsk | 36230 | 6 | — | 0480-tools-1.js |
| prAnswer | 36237 | 8 | — | 0480-tools-1.js |
| prParts | 36246 | 7 | — | 0480-tools-1.js |
| prJudge | 36254 | 23 | — | 0480-tools-1.js |
| prHint | 36278 | 11 | — | 0480-tools-1.js |
| prRedo | 36289 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36290 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36291 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36295 | 2 | — | 0480-tools-1.js |
| prIsIT | 36297 | 1 | — | 0480-tools-1.js |
| prSub | 36298 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36299 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36300 | 76 | — | 0480-tools-1.js |
| prAskIT | 36376 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36402 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36414 | 18 | — | 0480-tools-1.js |
| prHintIT | 36433 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36461 | 32 | — | 0480-tools-1.js |
| itGoName | 36609 | 6 | — | 0490-tools-2.js |
| itGo | 36615 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36620 | 23 | — | 0490-tools-2.js |
| openITIndex | 36643 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36657 | 13 | — | 0490-tools-2.js |
| prPrint | 36670 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36680 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36790 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36874 | 1 | — | 0490-tools-2.js |
| cardOf | 36883 | 1 | — | 0490-tools-2.js |
| levelName | 36884 | 1 | — | 0490-tools-2.js |
| openLearn | 36885 | 31 | — | 0490-tools-2.js |
| cardGraph | 36917 | 37 | — | 0490-tools-2.js |
| cardExample | 36958 | 18 | — | 0490-tools-2.js |
| cardSection | 36976 | 1 | — | 0490-tools-2.js |
| symLearned | 36993 | 1 | — | 0490-tools-2.js |
| symDictInto | 36994 | 25 | — | 0490-tools-2.js |
| symExample | 37023 | 7 | — | 0490-tools-2.js |
| symSlider | 37031 | 28 | — | 0490-tools-2.js |
| openSymCard | 37060 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37087 | 33 | — | 0490-tools-2.js |
| openCard | 37121 | 35 | — | 0490-tools-2.js |
| autoArgs | 37157 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37158 | 28 | — | 0490-tools-2.js |
| keyWhere | 37190 | 8 | — | 0490-tools-2.js |
| howShown | 37198 | 1 | — | 0490-tools-2.js |
| howGo | 37199 | 1 | — | 0490-tools-2.js |
| howRow | 37200 | 9 | — | 0490-tools-2.js |
| cardForLine | 37210 | 24 | — | 0490-tools-2.js |
| cardKeys | 37235 | 1 | — | 0490-tools-2.js |
| cardHow | 37240 | 7 | — | 0490-tools-2.js |
| lsE | 37248 | 1 | — | 0490-tools-2.js |
| lsS | 37249 | 1 | — | 0490-tools-2.js |
| ownText | 37251 | 1 | — | 0490-tools-2.js |
| lessonFill | 37262 | 10 | — | 0490-tools-2.js |
| prHow | 37274 | 1 | — | 0490-tools-2.js |
| unitSheet | 37277 | 10 | — | 0490-tools-2.js |
| newestLine | 37290 | 1 | — | 0490-tools-2.js |
| openToolId | 37291 | 1 | — | 0490-tools-2.js |
| open3dTry | 37293 | 7 | — | 0490-tools-2.js |
| needLine | 37300 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37301 | 36 | — | 0490-tools-2.js |
| openAppCard | 37337 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37356 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37361 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37369 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37379 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37413 | 8 | — | 0500-lists.js |
| openLists | 37421 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37445 | 2 | — | 0510-result-actions.js |
| copyActs | 37447 | 1 | — | 0510-result-actions.js |
| valueSheet | 37448 | 6 | — | 0510-result-actions.js |
| resultSheet | 37462 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37475 | 7 | — | 0510-result-actions.js |
| keepResult | 37490 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37500 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37684 | 24 | — | 0520-settings.js |
| openSettings | 37708 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37917 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37959 | 1 | — | 0520-settings.js |
| updateChips | 37960 | 12 | — | 0520-settings.js |
| fitBar | 37980 | 6 | — | 0520-settings.js |
| fitEntry | 38006 | 33 | — | 0520-settings.js |
| fieldInSight | 38041 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38051 | 10 | — | 0520-settings.js |
| precisionOther | 38062 | 6 | — | 0520-settings.js |
| cycle | 38068 | 7 | — | 0520-settings.js |
| quickNow | 38079 | 1 | — | 0520-settings.js |
| quickSheet | 38080 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38102 | 6 | — | 0520-settings.js |
| saveSettings | 38113 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38131 | 5 | — | 0530-about.js |
| shareApp | 38137 | 6 | — | 0530-about.js |
| sendFeedback | 38145 | 9 | — | 0530-about.js |
| openAbout | 38154 | 53 | — | 0530-about.js |
| loadLicenses | 38208 | 10 | — | 0530-about.js |
| openLicenses | 38218 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38247 | 1 | — | 0540-pro.js |
| proPrompt | 38253 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38290 | 5 | — | 0540-pro.js |
| openTerms | 38298 | 1 | — | 0540-pro.js |
| cautionLine | 38304 | 4 | — | 0540-pro.js |
| joinSentences | 38309 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38314 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38326 | 1 | — | 0540-pro.js |
| PRO_LINE | 38328 | 24 | — | 0540-pro.js |
| PRO_INFO | 38353 | 32 | — | 0540-pro.js |
| proFeatures | 38389 | 7 | — | 0540-pro.js |
| proIco | 38419 | 6 | — | 0540-pro.js |
| freeFeatures | 38426 | 6 | — | 0540-pro.js |
| openPro | 38432 | 7 | — | 0540-pro.js |
| proStrip | 38443 | 18 | — | 0540-pro.js |
| fillPro | 38461 | 78 | — | 0540-pro.js |
| buyPro | 38539 | 4 | — | 0540-pro.js |
| restorePro | 38543 | 5 | — | 0540-pro.js |
| proChanged | 38549 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38565 | 30 | — | 0550-export.js |
| plainNumber | 38600 | 4 | — | 0550-export.js |
| clearHistImport | 38612 | 4 | histImport | 0550-export.js |
| importHistory | 38616 | 6 | histImport | 0550-export.js |
| csvContext | 38637 | 6 | — | 0550-export.js |
| readContext | 38643 | 13 | — | 0550-export.js |
| mapSnapshot | 38656 | 1 | — | 0550-export.js |
| fitFormOk | 38661 | 1 | — | 0550-export.js |
| histArith | 38662 | 1 | — | 0550-export.js |
| histValueOk | 38663 | 1 | — | 0550-export.js |
| saysExact | 38666 | 1 | — | 0550-export.js |
| keptValueOk | 38667 | 1 | — | 0550-export.js |
| histDec | 38675 | 1 | — | 0550-export.js |
| histValueCell | 38694 | 1 | — | 0550-export.js |
| histSolFits | 38697 | 9 | — | 0550-export.js |
| histValueFits | 38709 | 21 | — | 0550-export.js |
| histToolFromFile | 38734 | 15 | — | 0550-export.js |
| exprForm | 38753 | 1 | — | 0550-export.js |
| histKeyExpr | 38754 | 1 | — | 0550-export.js |
| histFromComma | 38756 | 7 | — | 0550-export.js |
| histFromFile | 38767 | 6 | — | 0550-export.js |
| histExprFromFile | 38776 | 4 | — | 0550-export.js |
| histMinute | 38782 | 1 | — | 0550-export.js |
| histFileSame | 38795 | 23 | — | 0550-export.js |
| histAnswerKey | 38821 | 6 | — | 0550-export.js |
| histSameLine | 38830 | 2 | — | 0550-export.js |
| renumberRead | 38836 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38851 | 6 | — | 0550-export.js |
| parseHistoryFile | 38858 | 102 | — | 0550-export.js |
| histCsvKey | 38986 | 1 | — | 0550-export.js |
| readHistoryFile | 38995 | 85 | histPinned | 0550-export.js |
| historyFileText | 39084 | 1 | — | 0550-export.js |
| exportHistory | 39087 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39111 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39116 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39124 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39134 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39140 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39149 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39167 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39197 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39220 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39232 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39243 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39284 | 7 | — | 0570-back-pause.js |
| resetKeys | 39295 | 5 | — | 0570-back-pause.js |
| resetSheet | 39300 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39325 | 12 | — | 0570-back-pause.js |
| undoReady | 39339 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39343 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39345 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39348 | 7 | — | 0570-back-pause.js |
| resetAll | 39355 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39385 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39394 | 23 | — | 0570-back-pause.js |
| defsOf | 39417 | 1 | — | 0570-back-pause.js |
| namesGone | 39419 | 10 | — | 0570-back-pause.js |
| putBackLater | 39432 | 7 | — | 0570-back-pause.js |
| lostSheet | 39441 | 10 | — | 0570-back-pause.js |
| resetUndo | 39451 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39512 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39521 | 4 | — | 0570-back-pause.js |
| plainObj | 39525 | 1 | — | 0570-back-pause.js |
| keptInner | 39527 | 1 | — | 0570-back-pause.js |
| nameOk | 39529 | 1 | — | 0570-back-pause.js |
| textOk | 39530 | 1 | — | 0570-back-pause.js |
| defVarOk | 39531 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39532 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39535 | 2 | — | 0570-back-pause.js |
| backupValue | 39538 | 57 | — | 0570-back-pause.js |
| backupCheck | 39598 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39647 | 4 | — | 0570-back-pause.js |
| utf8Size | 39672 | 10 | — | 0570-back-pause.js |
| megabytes | 39682 | 1 | — | 0570-back-pause.js |
| groupedInt | 39683 | 1 | — | 0570-back-pause.js |
| backupOver | 39685 | 35 | — | 0570-back-pause.js |
| backupData | 39721 | 24 | — | 0570-back-pause.js |
| backupExport | 39745 | 31 | — | 0570-back-pause.js |
| backupSaved | 39777 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39791 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39809 | 13 | — | 0570-back-pause.js |
| backupArrived | 39823 | 7 | — | 0570-back-pause.js |
| backupSheet | 39831 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39861 | 1 | — | 0570-back-pause.js |
| defineEach | 39863 | 13 | — | 0570-back-pause.js |
| backupApply | 39876 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39927 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39928 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39961 | 3 | — | 0580-boot.js |
| activeSkin | 39964 | 1 | — | 0580-boot.js |
| skinFace | 39966 | 6 | — | 0580-boot.js |
| openSettingAt | 39973 | 8 | — | 0580-boot.js |
| openThemes | 39982 | 5 | — | 0580-boot.js |
| closeSkinTip | 39992 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39993 | 21 | skinTip | 0580-boot.js |
| tellBars | 40017 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40027 | 7 | — | 0580-boot.js |
| addKeyHint | 40035 | 4 | — | 0580-boot.js |
| syncKeyHints | 40039 | 6 | — | 0580-boot.js |
| fitKeyHints | 40047 | 13 | — | 0580-boot.js |
| applyTheme | 40061 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40092 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40117 | 18 | — | 0580-boot.js |
| chooseLanguage | 40138 | 5 | — | 0580-boot.js |
| langAutoLabel | 40144 | 5 | — | 0580-boot.js |
| langAutoNote | 40149 | 1 | — | 0580-boot.js |
| setLanguage | 40150 | 27 | — | 0580-boot.js |
| laterScript | 40206 | 23 | — | 0580-boot.js |
| holdTaps | 40231 | 18 | — | 0580-boot.js |
| readKatex | 40250 | 19 | — | 0580-boot.js |
| wordsMoved | 40273 | 7 | — | 0580-boot.js |
| afterStart | 40280 | 1 | — | 0580-boot.js |
| boot | 40281 | 38 | — | 0580-boot.js |
| startEngine | 40321 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40323 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40370 | 7 | — | 0580-boot.js |
