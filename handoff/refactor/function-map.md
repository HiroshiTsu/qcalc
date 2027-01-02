# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,363、ページの関数の一番上の関数 1,854、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25222 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33808 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32803 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26665 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6025 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34733 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30408 | 257 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24966 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28132 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15233 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27338 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37668 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18671 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24051 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10034 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21355 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35893 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23044 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22127 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18894 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12588 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23843 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32396 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28579 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19458 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35584 | 146 | tools | 0480-tools-1.js |
| revShells | 18150 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18414 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5323 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15962 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12759 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2950 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1962 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1783 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11778 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1969 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2483 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28760 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9152 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28903 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32675 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1966 | 64 | 2 | keepLine, releaseKept |
| histSel | 1943 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1971 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13964 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1945 | 5 | 2 | memAdd, memOp |
| backupTip | 39886 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1943 | 4 | 2 | closeNews, showNews |
| fromBand | 1972 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5947 | 4 | 2 | commit, commitWork |
| stopping | 5947 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39951 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1971 | 2 | 2 | liveCell, liveCellOff |
| refitT | 971 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1057 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3764 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5947 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13273 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13964 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38569 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39191 | 1 | 2 | fileSaved, saveText |
| S | 1020 | 80 | 1 | openSettings |
| NF | 1089 | 46 | 1 | applyNumFmt |
| commaMode | 1089 | 32 | 1 | applyNumFmt |
| engineReady | 3764 | 13 | 1 | tryEngine |
| ansNos | 1801 | 10 | 1 | setAnsNos |
| PRO | 1341 | 6 | 1 | proChanged |
| dualKeys | 2483 | 6 | 1 | applyDualKeys |
| rpnKeys | 2436 | 5 | 1 | buildKeypad |
| digitsSeen | 29817 | 4 | 1 | digitsMark |
| histQuery | 1943 | 3 | 1 | closeHistSearch |
| liveRes | 1970 | 3 | 1 | showPreview |
| histReveal | 1975 | 3 | 1 | revealHistLine |
| histTouching | 1985 | 3 | 1 | histTouchEnd |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 38081 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2597 | 2 | 1 | progBand |
| rpnEl | 2797 | 2 | 1 | rpnPaint |
| previewTimer | 3764 | 2 | 1 | exprChanged |
| busyTimer | 5947 | 2 | 1 | commitWork |
| flashTimer | 6318 | 2 | 1 | flashRecorded |
| iRad | 16377 | 2 | 1 | computeCurveSolid |
| engineError | 38081 | 2 | 1 | tryEngine |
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
| fadeSel | 9392 | 1 | — | 0120-giac-3.js |
| fadesIn | 9393 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9406 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9419 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9453 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9475 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9476 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9484 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9519 | 1 | — | 0120-giac-3.js |
| historyMenu | 9520 | 93 | — | 0120-giac-3.js |
| functionOfX | 9615 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9624 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9639 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9698 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9705 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9715 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9727 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9742 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9747 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9760 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9762 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9775 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9778 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9799 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9805 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9806 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9813 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9843 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9844 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9848 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9867 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9986 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10034 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10224 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10289 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10324 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10345 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11459 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11473 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11476 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11482 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11483 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11500 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11504 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11505 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11517 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11527 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11589 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11629 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11762 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11799 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11806 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11807 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11819 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11820 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11821 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11822 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11828 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11857 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11864 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11876 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11885 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11901 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11955 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11996 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12005 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12014 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12023 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12033 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12049 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12057 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12063 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12079 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12083 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12095 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12096 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12098 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12101 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12107 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12123 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12124 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12126 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12133 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12154 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12165 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12176 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12199 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12209 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12219 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12226 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12234 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12235 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12284 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12288 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12300 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12354 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12366 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12384 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12385 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12386 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12386 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12386 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12390 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12401 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12402 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12408 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12425 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12432 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12443 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12451 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12479 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12481 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12495 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12510 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12543 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12557 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12564 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12565 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12583 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12588 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12751 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12762 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12780 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12789 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12810 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12816 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12837 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12843 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12853 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12868 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12901 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12906 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12945 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12973 | 4 | — | 0150-a-line-of-the.js |
| layers | 12977 | 18 | — | 0150-a-line-of-the.js |
| panel | 12997 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 13042 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13117 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13148 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13165 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13216 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13246 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13274 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13279 | 14 | — | 0160-examples.js |
| runStarter | 13293 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13303 | 1 | — | 0160-examples.js |
| useExample | 13445 | 4 | — | 0160-examples.js |
| openExamples | 13449 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13485 | 8 | — | 0170-catalogs.js |
| readCatalog | 13508 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13577 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13585 | 7 | — | 0170-catalogs.js |
| catName | 13633 | 1 | — | 0170-catalogs.js |
| openCatalog | 13803 | 67 | — | 0170-catalogs.js |
| localName | 13875 | 8 | — | 0170-catalogs.js |
| catalogRow | 13883 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13924 | 6 | — | 0170-catalogs.js |
| argSep | 13932 | 1 | — | 0170-catalogs.js |
| syntaxText | 13933 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13944 | 4 | — | 0170-catalogs.js |
| useItem | 13948 | 5 | — | 0170-catalogs.js |
| unitText | 13991 | 5 | — | 0170-catalogs.js |
| loadSugData | 13996 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14003 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14031 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14047 | 15 | — | 0170-catalogs.js |
| unitsIn | 14064 | 14 | — | 0170-catalogs.js |
| unitNote | 14078 | 1 | — | 0170-catalogs.js |
| conversionChips | 14118 | 13 | — | 0170-catalogs.js |
| nameChips | 14133 | 40 | — | 0170-catalogs.js |
| ownChips | 14174 | 7 | — | 0170-catalogs.js |
| unitCategory | 14182 | 4 | — | 0170-catalogs.js |
| showSuggest | 14186 | 11 | — | 0170-catalogs.js |
| applySuggest | 14198 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14224 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14266 | 62 | — | 0170-catalogs.js |
| argContext | 14334 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14352 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14389 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14423 | 1 | — | 0180-plot.js |
| topParts | 14425 | 12 | — | 0180-plot.js |
| topEquals | 14438 | 9 | — | 0180-plot.js |
| polarText | 14448 | 1 | — | 0180-plot.js |
| lineItems | 14450 | 28 | — | 0180-plot.js |
| equal2dKey | 14482 | 1 | — | 0180-plot.js |
| equal2dFor | 14483 | 9 | — | 0180-plot.js |
| plotItems | 14492 | 7 | — | 0180-plot.js |
| itemDefines | 14502 | 1 | — | 0180-plot.js |
| boxKind | 14517 | 1 | — | 0180-plot.js |
| tRange | 14519 | 1 | — | 0180-plot.js |
| sampleCurve | 14521 | 28 | — | 0180-plot.js |
| marchCells | 14551 | 48 | — | 0180-plot.js |
| gridAxis | 14599 | 1 | — | 0180-plot.js |
| computeImplicit | 14601 | 50 | — | 0180-plot.js |
| implicitWindow | 14652 | 8 | — | 0180-plot.js |
| shownExpr | 14663 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14675 | 1 | — | 0190-sliders.js |
| fkLetters | 14678 | 4 | — | 0190-sliders.js |
| sliderLetters | 14682 | 10 | — | 0190-sliders.js |
| withSliders | 14693 | 4 | — | 0190-sliders.js |
| sliderOf | 14700 | 9 | — | 0190-sliders.js |
| sliderSet | 14709 | 5 | — | 0190-sliders.js |
| sliderValues | 14714 | 5 | — | 0190-sliders.js |
| sliderShown | 14719 | 1 | — | 0190-sliders.js |
| sliderBox | 14722 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14850 | 22 | — | 0190-sliders.js |
| sliderGif | 14874 | 39 | — | 0190-sliders.js |
| frameWithBand | 14914 | 12 | — | 0190-sliders.js |
| closedCurve | 14928 | 6 | — | 0190-sliders.js |
| selfCrossings | 14940 | 35 | — | 0190-sliders.js |
| crossesItself | 14975 | 40 | — | 0190-sliders.js |
| polarCover | 15024 | 42 | — | 0190-sliders.js |
| overlapShare | 15066 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15106 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15137 | 1 | — | 0190-sliders.js |
| curveValue | 15138 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15159 | 23 | — | 0190-sliders.js |
| computeCurves | 15182 | 12 | — | 0190-sliders.js |
| curvesBox | 15195 | 8 | — | 0190-sliders.js |
| drawCurves | 15203 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15223 | 10 | — | 0190-sliders.js |
| openPlot | 15233 | 213 | — | 0190-sliders.js |
| openPlotWith | 15454 | 30 | — | 0190-sliders.js |
| askEngine | 15489 | 4 | — | 0190-sliders.js |
| askNumber | 15498 | 4 | — | 0190-sliders.js |
| askText | 15504 | 1 | — | 0190-sliders.js |
| withoutC | 15508 | 8 | — | 0190-sliders.js |
| applyPending | 15517 | 45 | — | 0190-sliders.js |
| compute | 15576 | 100 | — | 0190-sliders.js |
| autoView | 15676 | 58 | — | 0190-sliders.js |
| ctlRoom | 15735 | 4 | — | 0190-sliders.js |
| withoutRoom | 15740 | 5 | — | 0190-sliders.js |
| gifRoom | 15746 | 5 | — | 0190-sliders.js |
| niceStep | 15751 | 6 | — | 0190-sliders.js |
| fmt | 15758 | 7 | — | 0190-sliders.js |
| gridValues | 15767 | 8 | — | 0190-sliders.js |
| viewOk | 15776 | 4 | — | 0190-sliders.js |
| draw | 15780 | 108 | — | 0190-sliders.js |
| gripX | 15890 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15891 | 28 | — | 0190-sliders.js |
| shortValue | 15921 | 10 | — | 0190-sliders.js |
| zoom | 15931 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15962 | 134 | — | 0190-sliders.js |
| showPoint | 16096 | 22 | — | 0190-sliders.js |
| setItems | 16119 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16151 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16199 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16200 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16205 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16224 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16228 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16229 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16244 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16273 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16287 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16312 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16380 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16387 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16399 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16413 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16419 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16428 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16454 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16472 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16496 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16508 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16517 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16530 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16550 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16573 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16581 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16583 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16597 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16625 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16631 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16653 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16655 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16675 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16698 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16704 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16712 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16734 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16765 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16771 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16781 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16813 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16833 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16835 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16845 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16863 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16871 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16880 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16910 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16922 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16935 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16937 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16942 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16948 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16949 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16951 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16952 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16959 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16969 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16977 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17029 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17050 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17055 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17063 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17078 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17110 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17179 | 65 | — | 0230-area.js |
| syncAreaBox | 17245 | 8 | — | 0230-area.js |
| setAreaOpen | 17255 | 11 | — | 0230-area.js |
| revToggled | 17268 | 11 | — | 0230-area.js |
| revFailed | 17287 | 6 | — | 0230-area.js |
| revLit | 17293 | 1 | — | 0230-area.js |
| revTo3d | 17294 | 25 | — | 0230-area.js |
| revHint | 17321 | 13 | — | 0230-area.js |
| revReady | 17336 | 7 | — | 0230-area.js |
| buildShapes | 17347 | 27 | — | 0230-area.js |
| buildShapes2d | 17374 | 1 | — | 0230-area.js |
| drawShape2d | 17377 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17389 | 23 | — | 0230-area.js |
| areaG | 17412 | 1 | — | 0230-area.js |
| areaTyped | 17416 | 1 | — | 0230-area.js |
| areaPairChanged | 17417 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17489 | 16 | — | 0230-area.js |
| findCrossings | 17509 | 52 | — | 0230-area.js |
| crossingsOver | 17564 | 12 | — | 0230-area.js |
| placeDigits | 17579 | 1 | — | 0230-area.js |
| short | 17580 | 1 | — | 0230-area.js |
| splitRoots | 17582 | 8 | — | 0230-area.js |
| computeArea | 17593 | 12 | — | 0230-area.js |
| areaNotDrawn | 17606 | 10 | — | 0230-area.js |
| areaKey | 17617 | 4 | — | 0230-area.js |
| showAreaMode | 17621 | 7 | — | 0230-area.js |
| setAreaMode | 17628 | 11 | — | 0230-area.js |
| revealArea | 17640 | 9 | — | 0230-area.js |
| computeAreaOnly | 17650 | 95 | — | 0230-area.js |
| seriesY | 17747 | 11 | — | 0230-area.js |
| drawArea | 17758 | 88 | — | 0230-area.js |
| fmtK | 17847 | 5 | — | 0230-area.js |
| revState | 17853 | 4 | — | 0230-area.js |
| revUndoable | 17857 | 12 | — | 0230-area.js |
| revRestore | 17869 | 7 | — | 0230-area.js |
| revOpen | 17877 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17896 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17897 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17899 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17904 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17916 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17919 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17932 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17947 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17996 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18003 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18010 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18021 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18044 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18065 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18079 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18089 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18093 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18148 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18150 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18296 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18323 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18414 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18560 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18592 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18605 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18621 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18622 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18624 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18636 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18649 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18656 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18660 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18671 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18877 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18894 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19060 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19078 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19081 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19105 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19125 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19132 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19157 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19170 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19236 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19349 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19384 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19397 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19427 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19449 | 1 | — | 0260-volume.js |
| shapeTo3d | 19451 | 7 | — | 0260-volume.js |
| buildVolume3d | 19458 | 147 | — | 0260-volume.js |
| volumeAuto | 19607 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19619 | 7 | — | 0260-volume.js |
| drawSphere | 19628 | 26 | — | 0260-volume.js |
| clearVolume | 19655 | 8 | — | 0260-volume.js |
| setVolumeShade | 19665 | 15 | — | 0260-volume.js |
| solidNow | 19688 | 7 | — | 0260-volume.js |
| showSolidValues | 19695 | 17 | — | 0260-volume.js |
| solidRefresh | 19713 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19718 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19725 | 30 | — | 0260-volume.js |
| volumeSetup | 19756 | 10 | — | 0260-volume.js |
| realRegion | 19776 | 10 | — | 0260-volume.js |
| findRealRegion | 19786 | 58 | — | 0260-volume.js |
| signChanges | 19845 | 9 | — | 0260-volume.js |
| polar | 19854 | 1 | — | 0260-volume.js |
| regionExpr | 19857 | 6 | — | 0260-volume.js |
| regionNumeric | 19865 | 10 | — | 0260-volume.js |
| regionDigits | 19876 | 1 | — | 0260-volume.js |
| regionExact | 19882 | 1 | — | 0260-volume.js |
| regionIntegral | 19885 | 8 | — | 0260-volume.js |
| aboutValue | 19894 | 1 | — | 0260-volume.js |
| computeVolume | 19897 | 32 | — | 0260-volume.js |
| encOffer | 19932 | 9 | — | 0260-volume.js |
| computeSurface | 19943 | 71 | — | 0260-volume.js |
| encD | 20037 | 1 | — | 0260-volume.js |
| encGrid | 20039 | 5 | — | 0260-volume.js |
| encParts | 20045 | 22 | — | 0260-volume.js |
| encEdge | 20069 | 14 | — | 0260-volume.js |
| nearSimples | 20084 | 12 | — | 0260-volume.js |
| nearSimple | 20096 | 1 | — | 0260-volume.js |
| shiftSq | 20098 | 1 | — | 0260-volume.js |
| encValues | 20100 | 1 | — | 0260-volume.js |
| encRound | 20102 | 39 | — | 0260-volume.js |
| encRect | 20143 | 33 | — | 0260-volume.js |
| encSum | 20178 | 28 | — | 0260-volume.js |
| encNumeric | 20208 | 6 | — | 0260-volume.js |
| encText | 20215 | 12 | — | 0260-volume.js |
| encExpr | 20229 | 13 | — | 0260-volume.js |
| encIntegral | 20244 | 20 | — | 0260-volume.js |
| encRegion | 20267 | 34 | — | 0260-volume.js |
| computeEnclosed | 20302 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20392 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20393 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20406 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20418 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20439 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20441 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20541 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20614 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20631 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20631 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20633 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20641 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20656 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20664 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20670 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20705 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20715 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20727 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20811 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20817 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20826 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20905 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20907 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20916 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20941 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20972 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21038 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21058 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21071 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21082 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21083 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21089 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21147 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21148 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21148 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21149 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21150 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21151 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21152 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21189 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21203 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21204 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21210 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21234 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21243 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21278 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21285 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21288 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21295 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21313 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21320 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21348 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21354 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21355 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21545 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21558 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21608 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21616 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21632 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21666 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21684 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21685 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21692 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21698 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21710 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21715 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21730 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21749 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21770 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21820 | 10 | — | 0290-3d-plot-1.js |
| labText | 21831 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21834 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21835 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21846 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21861 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21866 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21885 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21900 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21929 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21931 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21933 | 1 | — | 0290-3d-plot-1.js |
| digits | 21935 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21945 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21949 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21956 | 29 | — | 0290-3d-plot-1.js |
| digText | 21986 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21995 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21997 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21999 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22003 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22015 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22095 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22104 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22120 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22127 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22302 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22329 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22358 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22379 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22391 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22404 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22417 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22475 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22478 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22507 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22585 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22616 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22657 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22702 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22709 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22715 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22724 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22729 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22735 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22736 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22737 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22741 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22742 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22743 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22751 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22803 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22827 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22884 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22914 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22947 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22971 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22978 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23037 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23044 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23255 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23274 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23317 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23320 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23321 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23323 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23327 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23333 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23448 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23497 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23517 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23652 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23665 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23722 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23843 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24008 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24051 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24252 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24273 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24275 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24286 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24305 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24336 | 1 | — | 0310-3d-plot-3.js |
| pp | 24338 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24341 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24348 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24358 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24365 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24403 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24443 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24451 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24458 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24488 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24490 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24497 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24514 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24528 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24603 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24718 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24788 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24817 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24870 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24895 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24954 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24966 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25218 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25222 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26011 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26024 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26045 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26076 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26296 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26297 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26299 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26308 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26309 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26313 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26321 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26322 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26328 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26339 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26340 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26353 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26386 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26400 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26420 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26442 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26465 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26485 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26502 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26507 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26513 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26527 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26528 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26553 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26579 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26593 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26618 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26628 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26638 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26665 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27212 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27218 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27222 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27223 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27224 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27230 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27249 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27307 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27311 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27317 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27325 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27338 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27552 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27609 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27612 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27615 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27616 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27617 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27643 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27650 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27662 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27671 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27691 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27714 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27720 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27724 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27743 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27781 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27825 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27859 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27861 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27862 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27868 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27870 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27882 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27895 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27907 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27918 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27937 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27950 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27972 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27979 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27991 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27996 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28041 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28069 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28084 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28132 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28380 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28405 | 14 | — | 0380-user-definitions.js |
| noteNames | 28420 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28439 | 8 | — | 0380-user-definitions.js |
| noArgument | 28448 | 1 | — | 0380-user-definitions.js |
| savedForm | 28450 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28455 | 30 | — | 0380-user-definitions.js |
| renameDef | 28489 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28500 | 5 | — | 0380-user-definitions.js |
| defsNow | 28556 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28562 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28578 | 1 | — | 0380-user-definitions.js |
| openDefs | 28579 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28734 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28742 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28761 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28796 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28807 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28808 | 5 | — | 0400-history-search-selection.js |
| againFor | 28816 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28823 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28830 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28840 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28844 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28892 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28904 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28925 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28937 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28950 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28963 | 1 | — | 0400-history-search-selection.js |
| selParts | 28967 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28976 | 46 | — | 0400-history-search-selection.js |
| selKey | 29027 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29028 | 26 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29055 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29084 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29092 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29121 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29128 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29142 | 15 | — | 0400-history-search-selection.js |
| putSum | 29158 | 37 | — | 0400-history-search-selection.js |
| selMore | 29195 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29233 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29238 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29250 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29251 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29267 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29276 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29314 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29328 | 7 | — | 0410-memory-keys.js |
| showMemory | 29335 | 12 | — | 0410-memory-keys.js |
| memOp | 29353 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29373 | 1 | — | 0410-memory-keys.js |
| memRecall | 29382 | 3 | — | 0410-memory-keys.js |
| memAdd | 29387 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29461 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29466 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29481 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29499 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29514 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29531 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29536 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29553 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29563 | 5 | — | 0420-what-is-new.js |
| CARDS | 29570 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29581 | 5 | — | 0420-what-is-new.js |
| closeNews | 29588 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29589 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29633 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29656 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29657 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29660 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29671 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29673 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29701 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29707 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29715 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29720 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29730 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29780 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29782 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29798 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29808 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29818 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29826 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29828 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29849 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29871 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29889 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29898 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29915 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29918 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29924 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29933 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29943 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29954 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29979 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29983 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29990 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30011 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30012 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30026 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30032 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30038 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30053 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30157 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30164 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30192 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30198 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30207 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30214 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30221 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30227 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30232 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30237 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30238 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30239 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30248 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30253 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30264 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30271 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30295 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30298 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30312 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30313 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30322 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30353 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30363 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30368 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30371 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30374 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30378 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30389 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30408 | 257 | — | 0440-everyday-calculations.js |
| showTable | 30667 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30684 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30686 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30694 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30698 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30705 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30714 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30721 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30728 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30751 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30752 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30758 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30762 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30774 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30788 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30852 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 30885 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30886 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 30975 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30992 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30997 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31003 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31041 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31043 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31045 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31048 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31055 | 1 | — | 0440-everyday-calculations.js |
| grown | 31058 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31063 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31177 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31179 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31219 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31226 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31228 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31229 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31231 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31231 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31233 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31235 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31238 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31242 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31242 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31244 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31245 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31246 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31248 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31250 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31263 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31267 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31268 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31272 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31332 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31340 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31347 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31362 | 64 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31427 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31526 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31600 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31651 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31728 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31772 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31782 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31844 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31851 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31853 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31873 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31874 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31875 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31877 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31880 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31881 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31927 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31942 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31946 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31952 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31958 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32005 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32021 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32023 | 5 | — | 0460-statistics-1.js |
| statNum | 32029 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32044 | 5 | — | 0460-statistics-1.js |
| statVal | 32053 | 4 | — | 0460-statistics-1.js |
| statPlain | 32065 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32076 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32088 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32100 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32113 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32120 | 4 | — | 0460-statistics-1.js |
| statMedian | 32130 | 1 | — | 0460-statistics-1.js |
| statSum | 32134 | 5 | — | 0460-statistics-1.js |
| statDevs | 32141 | 4 | — | 0460-statistics-1.js |
| statOne | 32146 | 17 | — | 0460-statistics-1.js |
| allSame | 32166 | 1 | — | 0460-statistics-1.js |
| statLine | 32169 | 17 | — | 0460-statistics-1.js |
| statR2 | 32189 | 9 | — | 0460-statistics-1.js |
| statModels | 32199 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32324 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32338 | 1 | — | 0460-statistics-1.js |
| notePut | 32339 | 1 | — | 0460-statistics-1.js |
| noteSum | 32340 | 1 | — | 0460-statistics-1.js |
| cellPut | 32343 | 1 | — | 0460-statistics-1.js |
| cellSum | 32344 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32345 | 21 | — | 0460-statistics-1.js |
| slipKey | 32394 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32396 | 155 | — | 0460-statistics-1.js |
| importDecode | 32568 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32586 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32607 | 7 | — | 0460-statistics-1.js |
| importParse | 32615 | 33 | — | 0460-statistics-1.js |
| importFailText | 32648 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32662 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32677 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32753 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32777 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32783 | 2 | — | 0460-statistics-1.js |
| noteWord | 32787 | 1 | — | 0460-statistics-1.js |
| noteUses | 32789 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32803 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33516 | 9 | — | 0470-statistics-2.js |
| DISTS | 33526 | 7 | — | 0470-statistics-2.js |
| distCheck | 33535 | 7 | — | 0470-statistics-2.js |
| distPdf | 33543 | 14 | — | 0470-statistics-2.js |
| distMoments | 33578 | 7 | — | 0470-statistics-2.js |
| distRange | 33585 | 8 | — | 0470-statistics-2.js |
| distExpr | 33599 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33614 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33634 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33677 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33705 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33721 | 8 | — | 0470-statistics-2.js |
| tickNum | 33729 | 1 | — | 0470-statistics-2.js |
| binStep | 33733 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33744 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33746 | 1 | — | 0470-statistics-2.js |
| statsNow | 33752 | 1 | — | 0470-statistics-2.js |
| statsWith | 33759 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33771 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33794 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33808 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34564 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34570 | 5 | — | 0470-statistics-2.js |
| unitKind | 34588 | 1 | — | 0470-statistics-2.js |
| convUnits | 34591 | 1 | — | 0470-statistics-2.js |
| unitShort | 34593 | 1 | — | 0470-statistics-2.js |
| unitName | 34595 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34597 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34598 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34600 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34602 | 4 | — | 0470-statistics-2.js |
| plainText | 34612 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34614 | 6 | — | 0470-statistics-2.js |
| currencySign | 34621 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34628 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34634 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34636 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34639 | 1 | — | 0470-statistics-2.js |
| unitParts | 34641 | 13 | — | 0470-statistics-2.js |
| unitWords | 34655 | 1 | — | 0470-statistics-2.js |
| unitFind | 34657 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34679 | 33 | — | 0470-statistics-2.js |
| openConverter | 34714 | 5 | — | 0470-statistics-2.js |
| convertPane | 34726 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34733 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35197 | 7 | — | 0480-tools-1.js |
| toolTexts | 35209 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35222 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35231 | 4 | — | 0480-tools-1.js |
| toolMoment | 35240 | 1 | — | 0480-tools-1.js |
| toolCopy | 35241 | 1 | — | 0480-tools-1.js |
| toolKeep | 35242 | 1 | — | 0480-tools-1.js |
| toolMemo | 35244 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35245 | 1 | — | 0480-tools-1.js |
| itApi | 35246 | 8 | — | 0480-tools-1.js |
| loadCAD | 35255 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35261 | 4 | — | 0480-tools-1.js |
| cadApi | 35265 | 12 | — | 0480-tools-1.js |
| openCAD | 35277 | 4 | — | 0480-tools-1.js |
| pickCad | 35283 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35308 | 8 | — | 0480-tools-1.js |
| cadArrived | 35316 | 26 | — | 0480-tools-1.js |
| loadAR | 35343 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35346 | 4 | — | 0480-tools-1.js |
| arApi | 35352 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35359 | 3 | — | 0480-tools-1.js |
| loadTech | 35365 | 4 | — | 0480-tools-1.js |
| jsonOf | 35369 | 1 | — | 0480-tools-1.js |
| techApi | 35370 | 23 | — | 0480-tools-1.js |
| openTech | 35393 | 3 | — | 0480-tools-1.js |
| openToolLine | 35397 | 1 | — | 0480-tools-1.js |
| itKindOf | 35402 | 17 | — | 0480-tools-1.js |
| itWork | 35419 | 4 | — | 0480-tools-1.js |
| itPreview | 35424 | 8 | — | 0480-tools-1.js |
| itCommit | 35433 | 13 | — | 0480-tools-1.js |
| updateItBand | 35449 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35465 | 3 | — | 0480-tools-1.js |
| useTool | 35468 | 12 | — | 0480-tools-1.js |
| toolRow | 35480 | 5 | — | 0480-tools-1.js |
| openTools | 35486 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35556 | 2 | — | 0480-tools-1.js |
| PV | 35559 | 23 | — | 0480-tools-1.js |
| PHYS | 35584 | 146 | — | 0480-tools-1.js |
| typedSig | 35732 | 8 | — | 0480-tools-1.js |
| sigRound | 35744 | 17 | — | 0480-tools-1.js |
| unitShow | 35762 | 1 | — | 0480-tools-1.js |
| supNum | 35763 | 1 | — | 0480-tools-1.js |
| unitDim | 35766 | 8 | — | 0480-tools-1.js |
| closedExpr | 35777 | 1 | — | 0480-tools-1.js |
| physValue | 35778 | 16 | — | 0480-tools-1.js |
| physParse | 35795 | 6 | — | 0480-tools-1.js |
| physAsk | 35814 | 1 | — | 0480-tools-1.js |
| physGate | 35816 | 25 | — | 0480-tools-1.js |
| physSolve | 35841 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35893 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36090 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36091 | 1 | — | 0480-tools-1.js |
| prRng | 36094 | 5 | — | 0480-tools-1.js |
| prGcd | 36099 | 1 | — | 0480-tools-1.js |
| prQ | 36100 | 1 | — | 0480-tools-1.js |
| prQtext | 36101 | 1 | — | 0480-tools-1.js |
| prPoly | 36104 | 9 | — | 0480-tools-1.js |
| prMake | 36114 | 75 | — | 0480-tools-1.js |
| prSteps | 36190 | 1 | — | 0480-tools-1.js |
| prAsk | 36191 | 6 | — | 0480-tools-1.js |
| prAnswer | 36198 | 8 | — | 0480-tools-1.js |
| prParts | 36207 | 7 | — | 0480-tools-1.js |
| prJudge | 36215 | 23 | — | 0480-tools-1.js |
| prHint | 36239 | 11 | — | 0480-tools-1.js |
| prRedo | 36250 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36251 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36252 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36256 | 2 | — | 0480-tools-1.js |
| prIsIT | 36258 | 1 | — | 0480-tools-1.js |
| prSub | 36259 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36260 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36261 | 76 | — | 0480-tools-1.js |
| prAskIT | 36337 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36363 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36375 | 18 | — | 0480-tools-1.js |
| prHintIT | 36394 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36422 | 32 | — | 0480-tools-1.js |
| itGoName | 36570 | 6 | — | 0490-tools-2.js |
| itGo | 36576 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36581 | 23 | — | 0490-tools-2.js |
| openITIndex | 36604 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36618 | 13 | — | 0490-tools-2.js |
| prPrint | 36631 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36641 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36751 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36835 | 1 | — | 0490-tools-2.js |
| cardOf | 36844 | 1 | — | 0490-tools-2.js |
| levelName | 36845 | 1 | — | 0490-tools-2.js |
| openLearn | 36846 | 31 | — | 0490-tools-2.js |
| cardGraph | 36878 | 37 | — | 0490-tools-2.js |
| cardExample | 36919 | 18 | — | 0490-tools-2.js |
| cardSection | 36937 | 1 | — | 0490-tools-2.js |
| symLearned | 36954 | 1 | — | 0490-tools-2.js |
| symDictInto | 36955 | 25 | — | 0490-tools-2.js |
| symExample | 36984 | 7 | — | 0490-tools-2.js |
| symSlider | 36992 | 28 | — | 0490-tools-2.js |
| openSymCard | 37021 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37048 | 33 | — | 0490-tools-2.js |
| openCard | 37082 | 35 | — | 0490-tools-2.js |
| autoArgs | 37118 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37119 | 27 | — | 0490-tools-2.js |
| keyWhere | 37150 | 8 | — | 0490-tools-2.js |
| howShown | 37158 | 1 | — | 0490-tools-2.js |
| howGo | 37159 | 1 | — | 0490-tools-2.js |
| howRow | 37160 | 9 | — | 0490-tools-2.js |
| cardForLine | 37170 | 24 | — | 0490-tools-2.js |
| cardKeys | 37195 | 1 | — | 0490-tools-2.js |
| cardHow | 37200 | 7 | — | 0490-tools-2.js |
| lsE | 37208 | 1 | — | 0490-tools-2.js |
| lsS | 37209 | 1 | — | 0490-tools-2.js |
| ownText | 37211 | 1 | — | 0490-tools-2.js |
| lessonFill | 37222 | 10 | — | 0490-tools-2.js |
| prHow | 37234 | 1 | — | 0490-tools-2.js |
| unitSheet | 37237 | 10 | — | 0490-tools-2.js |
| newestLine | 37250 | 1 | — | 0490-tools-2.js |
| openToolId | 37251 | 1 | — | 0490-tools-2.js |
| open3dTry | 37253 | 7 | — | 0490-tools-2.js |
| needLine | 37260 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37261 | 36 | — | 0490-tools-2.js |
| openAppCard | 37297 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37316 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37321 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37329 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37339 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37373 | 8 | — | 0500-lists.js |
| openLists | 37381 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37405 | 2 | — | 0510-result-actions.js |
| copyActs | 37407 | 1 | — | 0510-result-actions.js |
| valueSheet | 37408 | 6 | — | 0510-result-actions.js |
| resultSheet | 37422 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37435 | 7 | — | 0510-result-actions.js |
| keepResult | 37450 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37460 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37644 | 24 | — | 0520-settings.js |
| openSettings | 37668 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37877 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37919 | 1 | — | 0520-settings.js |
| updateChips | 37920 | 12 | — | 0520-settings.js |
| fitBar | 37940 | 6 | — | 0520-settings.js |
| fitEntry | 37966 | 33 | — | 0520-settings.js |
| fieldInSight | 38001 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38011 | 10 | — | 0520-settings.js |
| precisionOther | 38022 | 6 | — | 0520-settings.js |
| cycle | 38028 | 7 | — | 0520-settings.js |
| quickNow | 38039 | 1 | — | 0520-settings.js |
| quickSheet | 38040 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38062 | 6 | — | 0520-settings.js |
| saveSettings | 38073 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38091 | 5 | — | 0530-about.js |
| shareApp | 38097 | 6 | — | 0530-about.js |
| sendFeedback | 38105 | 9 | — | 0530-about.js |
| openAbout | 38114 | 53 | — | 0530-about.js |
| loadLicenses | 38168 | 10 | — | 0530-about.js |
| openLicenses | 38178 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38207 | 1 | — | 0540-pro.js |
| proPrompt | 38213 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38250 | 5 | — | 0540-pro.js |
| openTerms | 38258 | 1 | — | 0540-pro.js |
| cautionLine | 38264 | 4 | — | 0540-pro.js |
| joinSentences | 38269 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38274 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38286 | 1 | — | 0540-pro.js |
| PRO_LINE | 38288 | 24 | — | 0540-pro.js |
| PRO_INFO | 38313 | 32 | — | 0540-pro.js |
| proFeatures | 38349 | 7 | — | 0540-pro.js |
| proIco | 38379 | 6 | — | 0540-pro.js |
| freeFeatures | 38386 | 6 | — | 0540-pro.js |
| openPro | 38392 | 7 | — | 0540-pro.js |
| proStrip | 38403 | 18 | — | 0540-pro.js |
| fillPro | 38421 | 78 | — | 0540-pro.js |
| buyPro | 38499 | 4 | — | 0540-pro.js |
| restorePro | 38503 | 5 | — | 0540-pro.js |
| proChanged | 38509 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38525 | 30 | — | 0550-export.js |
| plainNumber | 38560 | 4 | — | 0550-export.js |
| clearHistImport | 38572 | 4 | histImport | 0550-export.js |
| importHistory | 38576 | 6 | histImport | 0550-export.js |
| csvContext | 38597 | 6 | — | 0550-export.js |
| readContext | 38603 | 13 | — | 0550-export.js |
| mapSnapshot | 38616 | 1 | — | 0550-export.js |
| fitFormOk | 38621 | 1 | — | 0550-export.js |
| histArith | 38622 | 1 | — | 0550-export.js |
| histValueOk | 38623 | 1 | — | 0550-export.js |
| saysExact | 38626 | 1 | — | 0550-export.js |
| keptValueOk | 38627 | 1 | — | 0550-export.js |
| histDec | 38635 | 1 | — | 0550-export.js |
| histValueCell | 38654 | 1 | — | 0550-export.js |
| histSolFits | 38657 | 9 | — | 0550-export.js |
| histValueFits | 38669 | 21 | — | 0550-export.js |
| histToolFromFile | 38694 | 15 | — | 0550-export.js |
| exprForm | 38713 | 1 | — | 0550-export.js |
| histKeyExpr | 38714 | 1 | — | 0550-export.js |
| histFromComma | 38716 | 7 | — | 0550-export.js |
| histFromFile | 38727 | 6 | — | 0550-export.js |
| histExprFromFile | 38736 | 4 | — | 0550-export.js |
| histMinute | 38742 | 1 | — | 0550-export.js |
| histFileSame | 38755 | 23 | — | 0550-export.js |
| histAnswerKey | 38781 | 6 | — | 0550-export.js |
| histSameLine | 38790 | 2 | — | 0550-export.js |
| renumberRead | 38796 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38811 | 6 | — | 0550-export.js |
| parseHistoryFile | 38818 | 102 | — | 0550-export.js |
| histCsvKey | 38946 | 1 | — | 0550-export.js |
| readHistoryFile | 38955 | 85 | histPinned | 0550-export.js |
| historyFileText | 39044 | 1 | — | 0550-export.js |
| exportHistory | 39047 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39071 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39076 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39084 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39094 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39100 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39109 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39127 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39157 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39180 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39192 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39203 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39244 | 7 | — | 0570-back-pause.js |
| resetKeys | 39255 | 5 | — | 0570-back-pause.js |
| resetSheet | 39260 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39285 | 12 | — | 0570-back-pause.js |
| undoReady | 39299 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39303 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39305 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39308 | 7 | — | 0570-back-pause.js |
| resetAll | 39315 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39345 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39354 | 23 | — | 0570-back-pause.js |
| defsOf | 39377 | 1 | — | 0570-back-pause.js |
| namesGone | 39379 | 10 | — | 0570-back-pause.js |
| putBackLater | 39392 | 7 | — | 0570-back-pause.js |
| lostSheet | 39401 | 10 | — | 0570-back-pause.js |
| resetUndo | 39411 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39472 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39481 | 4 | — | 0570-back-pause.js |
| plainObj | 39485 | 1 | — | 0570-back-pause.js |
| keptInner | 39487 | 1 | — | 0570-back-pause.js |
| nameOk | 39489 | 1 | — | 0570-back-pause.js |
| textOk | 39490 | 1 | — | 0570-back-pause.js |
| defVarOk | 39491 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39492 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39495 | 2 | — | 0570-back-pause.js |
| backupValue | 39498 | 57 | — | 0570-back-pause.js |
| backupCheck | 39558 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39607 | 4 | — | 0570-back-pause.js |
| utf8Size | 39632 | 10 | — | 0570-back-pause.js |
| megabytes | 39642 | 1 | — | 0570-back-pause.js |
| groupedInt | 39643 | 1 | — | 0570-back-pause.js |
| backupOver | 39645 | 35 | — | 0570-back-pause.js |
| backupData | 39681 | 24 | — | 0570-back-pause.js |
| backupExport | 39705 | 31 | — | 0570-back-pause.js |
| backupSaved | 39737 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39751 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39769 | 13 | — | 0570-back-pause.js |
| backupArrived | 39783 | 7 | — | 0570-back-pause.js |
| backupSheet | 39791 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39821 | 1 | — | 0570-back-pause.js |
| defineEach | 39823 | 13 | — | 0570-back-pause.js |
| backupApply | 39836 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39887 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39888 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39921 | 3 | — | 0580-boot.js |
| activeSkin | 39924 | 1 | — | 0580-boot.js |
| skinFace | 39926 | 6 | — | 0580-boot.js |
| openSettingAt | 39933 | 8 | — | 0580-boot.js |
| openThemes | 39942 | 5 | — | 0580-boot.js |
| closeSkinTip | 39952 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39953 | 21 | skinTip | 0580-boot.js |
| tellBars | 39977 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39987 | 7 | — | 0580-boot.js |
| addKeyHint | 39995 | 4 | — | 0580-boot.js |
| syncKeyHints | 39999 | 6 | — | 0580-boot.js |
| fitKeyHints | 40007 | 13 | — | 0580-boot.js |
| applyTheme | 40021 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40052 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40077 | 18 | — | 0580-boot.js |
| chooseLanguage | 40098 | 5 | — | 0580-boot.js |
| langAutoLabel | 40104 | 5 | — | 0580-boot.js |
| langAutoNote | 40109 | 1 | — | 0580-boot.js |
| setLanguage | 40110 | 27 | — | 0580-boot.js |
| laterScript | 40166 | 23 | — | 0580-boot.js |
| holdTaps | 40191 | 18 | — | 0580-boot.js |
| readKatex | 40210 | 19 | — | 0580-boot.js |
| wordsMoved | 40233 | 7 | — | 0580-boot.js |
| afterStart | 40240 | 1 | — | 0580-boot.js |
| boot | 40241 | 38 | — | 0580-boot.js |
| startEngine | 40281 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40283 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40330 | 7 | — | 0580-boot.js |
