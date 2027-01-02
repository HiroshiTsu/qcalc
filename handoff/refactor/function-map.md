# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,343、ページの関数の一番上の関数 1,852、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25220 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33788 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32783 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26663 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6027 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34713 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30405 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24964 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28130 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15232 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27336 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37648 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18670 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24049 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10035 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21353 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35873 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23042 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22125 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18893 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12589 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23841 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32376 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28577 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19457 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35564 | 146 | tools | 0480-tools-1.js |
| revShells | 18149 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18413 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5325 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15961 | 134 | sliders (1.15.0) | 0190-sliders.js |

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
| ratesTime | 28758 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9153 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28901 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32655 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1966 | 64 | 2 | keepLine, releaseKept |
| histSel | 1943 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1971 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13963 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1945 | 5 | 2 | memAdd, memOp |
| backupTip | 39866 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1943 | 4 | 2 | closeNews, showNews |
| fromBand | 1972 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5949 | 4 | 2 | commit, commitWork |
| stopping | 5949 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39931 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1971 | 2 | 2 | liveCell, liveCellOff |
| refitT | 971 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1057 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3766 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5949 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13273 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13963 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38549 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39171 | 1 | 2 | fileSaved, saveText |
| S | 1020 | 80 | 1 | openSettings |
| NF | 1089 | 46 | 1 | applyNumFmt |
| commaMode | 1089 | 32 | 1 | applyNumFmt |
| engineReady | 3766 | 13 | 1 | tryEngine |
| ansNos | 1801 | 10 | 1 | setAnsNos |
| PRO | 1341 | 6 | 1 | proChanged |
| dualKeys | 2483 | 6 | 1 | applyDualKeys |
| rpnKeys | 2436 | 5 | 1 | buildKeypad |
| digitsSeen | 29814 | 4 | 1 | digitsMark |
| histQuery | 1943 | 3 | 1 | closeHistSearch |
| liveRes | 1970 | 3 | 1 | showPreview |
| histReveal | 1975 | 3 | 1 | revealHistLine |
| histTouching | 1985 | 3 | 1 | histTouchEnd |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 38061 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2597 | 2 | 1 | progBand |
| rpnEl | 2797 | 2 | 1 | rpnPaint |
| previewTimer | 3766 | 2 | 1 | exprChanged |
| busyTimer | 5949 | 2 | 1 | commitWork |
| flashTimer | 6320 | 2 | 1 | flashRecorded |
| iRad | 16376 | 2 | 1 | computeCurveSolid |
| engineError | 38061 | 2 | 1 | tryEngine |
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
| wrapScroll | 3414 | 7 | — | 0085-key-tabs-fit.js |
| wrapWidth | 3421 | 15 | — | 0085-key-tabs-fit.js |
| revealX | 3436 | 15 | — | 0085-key-tabs-fit.js |
| fitKeyTabs | 3459 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3498 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3499 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3535 | 1 | — | 0086-key-modes.js |
| kmParen | 3537 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3543 | 5 | — | 0086-key-modes.js |
| kmBuild | 3548 | 12 | — | 0086-key-modes.js |
| firstModes | 3569 | 5 | — | 0086-key-modes.js |
| kmTitle | 3582 | 1 | — | 0086-key-modes.js |
| kmChoose | 3583 | 5 | — | 0086-key-modes.js |
| kmSet | 3588 | 5 | — | 0086-key-modes.js |
| kmSync | 3594 | 24 | — | 0086-key-modes.js |
| kmLeave | 3619 | 1 | — | 0086-key-modes.js |
| focusExpr | 3620 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3634 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3654 | 9 | — | 0090-elements-2.js |
| givenRead | 3670 | 61 | — | 0090-elements-2.js |
| stopped | 3732 | 1 | — | 0090-elements-2.js |
| partOnly | 3734 | 14 | — | 0090-elements-2.js |
| leftOver | 3749 | 4 | — | 0090-elements-2.js |
| normalizeField | 3756 | 7 | — | 0090-elements-2.js |
| draftNow | 3768 | 1 | — | 0090-elements-2.js |
| syncTyping | 3809 | 1 | — | 0090-elements-2.js |
| widthsNow | 3814 | 1 | — | 0090-elements-2.js |
| exprChanged | 3817 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3841 | 1 | — | 0090-elements-2.js |
| asRead | 3842 | 1 | — | 0090-elements-2.js |
| treeProblem | 3865 | 30 | — | 0090-elements-2.js |
| isOpen | 3896 | 1 | — | 0090-elements-2.js |
| updateMathView | 3900 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3934 | 9 | — | 0090-elements-2.js |
| mathMarks | 3946 | 9 | — | 0090-elements-2.js |
| naturalSource | 3961 | 8 | — | 0090-elements-2.js |
| revealAt | 3969 | 10 | — | 0090-elements-2.js |
| revealIn | 3980 | 5 | — | 0090-elements-2.js |
| inputNotes | 4031 | 72 | — | 0090-elements-2.js |
| withNotes | 4105 | 10 | — | 0090-elements-2.js |
| previewFor | 4117 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4142 | 9 | — | 0090-elements-2.js |
| previewRefs | 4154 | 9 | — | 0090-elements-2.js |
| stopPreview | 4165 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4166 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4205 | 17 | — | 0090-elements-2.js |
| resultOf | 4224 | 1 | — | 0090-elements-2.js |
| shownText | 4225 | 6 | — | 0090-elements-2.js |
| displayResult | 4231 | 7 | — | 0090-elements-2.js |
| typedAgain | 4242 | 5 | — | 0090-elements-2.js |
| copyResultText | 4247 | 5 | — | 0090-elements-2.js |
| latexOf | 4255 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4289 | 20 | — | 0090-elements-2.js |
| ungroupText | 4311 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4317 | 4 | — | 0090-elements-2.js |
| resultText | 4321 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4332 | 40 | — | 0090-elements-2.js |
| supText | 4385 | 1 | — | 0090-elements-2.js |
| topApprox | 4387 | 13 | — | 0090-elements-2.js |
| answerWords | 4403 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4411 | 1 | — | 0090-elements-2.js |
| solved | 4412 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4415 | 1 | — | 0090-elements-2.js |
| resultLines | 4425 | 7 | — | 0090-elements-2.js |
| hasUnits | 4433 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4441 | 7 | — | 0090-elements-2.js |
| numberNodes | 4451 | 41 | — | 0090-elements-2.js |
| plainInto | 4493 | 14 | — | 0090-elements-2.js |
| groupText | 4513 | 14 | — | 0090-elements-2.js |
| mathWords | 4531 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4595 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4626 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4663 | 13 | — | 0090-elements-2.js |
| showResult | 4677 | 9 | — | 0090-elements-2.js |
| nearFit | 4686 | 12 | — | 0090-elements-2.js |
| showOnly | 4698 | 20 | — | 0090-elements-2.js |
| showReply | 4718 | 1 | — | 0090-elements-2.js |
| fitLines | 4721 | 37 | — | 0090-elements-2.js |
| isMathWord | 4761 | 1 | — | 0090-elements-2.js |
| mathResult | 4764 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4979 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4980 | 6 | — | 0090-elements-2.js |
| argName | 5066 | 8 | — | 0090-elements-2.js |
| argNames | 5074 | 1 | — | 0090-elements-2.js |
| kindText | 5075 | 7 | — | 0090-elements-2.js |
| lineMessage | 5085 | 1 | — | 0090-elements-2.js |
| localMessage | 5086 | 1 | — | 0090-elements-2.js |
| engineMessage | 5087 | 16 | — | 0090-elements-2.js |
| sayable | 5111 | 1 | — | 0090-elements-2.js |
| POLE | 5112 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5113 | 1 | — | 0090-elements-2.js |
| typedCall | 5115 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5119 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5130 | 1 | — | 0100-giac-1.js |
| casKind | 5134 | 4 | — | 0100-giac-1.js |
| lateReply | 5138 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5140 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5153 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5154 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5164 | 7 | — | 0100-giac-1.js |
| casHint | 5172 | 13 | — | 0100-giac-1.js |
| casLoad | 5188 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5192 | 9 | — | 0100-giac-1.js |
| casFailText | 5203 | 1 | — | 0100-giac-1.js |
| casPlain | 5210 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5211 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5216 | 6 | — | 0100-giac-1.js |
| casChecks | 5225 | 1 | — | 0100-giac-1.js |
| casSame | 5226 | 1 | — | 0100-giac-1.js |
| casClose | 5226 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5227 | 1 | — | 0100-giac-1.js |
| casCheck | 5227 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5234 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5264 | 21 | — | 0100-giac-1.js |
| casAngled | 5290 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5296 | 16 | — | 0100-giac-1.js |
| casSigned | 5315 | 9 | — | 0100-giac-1.js |
| casTry | 5325 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5473 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5496 | 65 | — | 0100-giac-1.js |
| whyNone | 5562 | 6 | — | 0100-giac-1.js |
| topArgs | 5569 | 10 | — | 0100-giac-1.js |
| orderNote | 5581 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5584 | 1 | — | 0100-giac-1.js |
| engineForm | 5585 | 1 | — | 0100-giac-1.js |
| exactAgain | 5596 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5607 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5645 | 15 | — | 0100-giac-1.js |
| quantityName | 5660 | 1 | — | 0100-giac-1.js |
| dimText | 5662 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5674 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5684 | 11 | — | 0100-giac-1.js |
| targetOf | 5696 | 19 | — | 0100-giac-1.js |
| dimSum | 5716 | 1 | — | 0100-giac-1.js |
| powersOf | 5717 | 1 | — | 0100-giac-1.js |
| sourceOf | 5719 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5738 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5739 | 1 | — | 0100-giac-1.js |
| otherKind | 5740 | 1 | — | 0100-giac-1.js |
| nearKind | 5743 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5801 | 25 | — | 0100-giac-1.js |
| showPreview | 5834 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5844 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5845 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5846 | 39 | — | 0100-giac-1.js |
| inchHint | 5888 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5902 | 1 | — | 0100-giac-1.js |
| symbolNote | 5905 | 21 | — | 0100-giac-1.js |
| inNote | 5927 | 4 | — | 0100-giac-1.js |
| inchNote | 5931 | 10 | — | 0100-giac-1.js |
| cutMessage | 5942 | 6 | — | 0100-giac-1.js |
| STARTING | 5949 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5964 | 1 | — | 0100-giac-1.js |
| fieldStep | 5965 | 1 | — | 0100-giac-1.js |
| later | 5966 | 1 | — | 0100-giac-1.js |
| waits | 5967 | 1 | — | 0100-giac-1.js |
| commit | 5988 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6007 | 5 | — | 0100-giac-1.js |
| unanswered | 6014 | 7 | — | 0100-giac-1.js |
| exactCame | 6024 | 3 | — | 0100-giac-1.js |
| commitWork | 6027 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6312 | 1 | — | 0100-giac-1.js |
| keptStale | 6313 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6317 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6321 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6332 | 11 | — | 0100-giac-1.js |
| keepLine | 6343 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6384 | 20 | — | 0100-giac-1.js |
| releaseKept | 6406 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6439 | 1 | — | 0100-giac-1.js |
| keptCut | 6446 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6497 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6522 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6555 | 16 | — | 0100-giac-1.js |
| definitionKept | 6573 | 23 | — | 0100-giac-1.js |
| definitionMade | 6596 | 11 | — | 0100-giac-1.js |
| setInput | 6607 | 13 | — | 0100-giac-1.js |
| hasAns | 6626 | 1 | — | 0110-giac-2.js |
| ansResolved | 6627 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6648 | 7 | — | 0110-giac-2.js |
| announce | 6680 | 7 | — | 0110-giac-2.js |
| formBoxes | 6710 | 1 | — | 0110-giac-2.js |
| cfRow | 6712 | 1 | — | 0110-giac-2.js |
| cfCol | 6713 | 1 | — | 0110-giac-2.js |
| cfOp | 6714 | 1 | — | 0110-giac-2.js |
| cfBig | 6715 | 1 | — | 0110-giac-2.js |
| cfT | 6716 | 1 | — | 0110-giac-2.js |
| cfLbl | 6717 | 1 | — | 0110-giac-2.js |
| textWidth | 6817 | 1 | — | 0110-giac-2.js |
| cfTeX | 6819 | 1 | — | 0110-giac-2.js |
| renderTeX | 6820 | 4 | — | 0110-giac-2.js |
| scanBox | 6828 | 11 | — | 0110-giac-2.js |
| boxText | 6840 | 5 | — | 0110-giac-2.js |
| asUnknown | 6848 | 5 | — | 0110-giac-2.js |
| formUnknown | 6856 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6858 | 9 | — | 0110-giac-2.js |
| formVar | 6868 | 5 | — | 0110-giac-2.js |
| formValue | 6873 | 10 | — | 0110-giac-2.js |
| eqNames | 6884 | 4 | — | 0110-giac-2.js |
| countEq | 6888 | 1 | — | 0110-giac-2.js |
| formProblems | 6890 | 36 | — | 0110-giac-2.js |
| formMissing | 6927 | 9 | — | 0110-giac-2.js |
| openForm | 6937 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7060 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7122 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7146 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7196 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7200 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7235 | 7 | — | 0110-giac-2.js |
| showCellPos | 7242 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7247 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7276 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7286 | 1 | — | 0110-giac-2.js |
| buildEquations | 7287 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7321 | 2 | — | 0110-giac-2.js |
| removeEquation | 7323 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7334 | 6 | — | 0110-giac-2.js |
| eqSide | 7341 | 5 | — | 0110-giac-2.js |
| solveExpr | 7346 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7360 | 4 | — | 0110-giac-2.js |
| closeForm | 7364 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7376 | 4 | — | 0110-giac-2.js |
| focusBox | 7383 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7392 | 11 | — | 0110-giac-2.js |
| formEnter | 7406 | 17 | — | 0110-giac-2.js |
| formChanged | 7423 | 68 | — | 0110-giac-2.js |
| revealResult | 7495 | 14 | — | 0110-giac-2.js |
| formInsert | 7510 | 16 | — | 0110-giac-2.js |
| formCalculate | 7526 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7559 | 8 | — | 0110-giac-2.js |
| formRestore | 7567 | 8 | — | 0110-giac-2.js |
| formRemember | 7576 | 19 | — | 0110-giac-2.js |
| keepDraft | 7598 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7603 | 5 | — | 0110-giac-2.js |
| formStep | 7609 | 14 | — | 0110-giac-2.js |
| formClear | 7623 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7634 | 23 | — | 0110-giac-2.js |
| matrixCells | 7658 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7668 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7681 | 8 | — | 0110-giac-2.js |
| tableIn | 7698 | 18 | — | 0110-giac-2.js |
| splitRow | 7716 | 1 | — | 0110-giac-2.js |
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
| promptSheet | 13247 | 20 | sheetResolve | 0150-a-line-of-the.js |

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
| readCatalog | 13507 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13576 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13584 | 7 | — | 0170-catalogs.js |
| catName | 13632 | 1 | — | 0170-catalogs.js |
| openCatalog | 13802 | 67 | — | 0170-catalogs.js |
| localName | 13874 | 8 | — | 0170-catalogs.js |
| catalogRow | 13882 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13923 | 6 | — | 0170-catalogs.js |
| argSep | 13931 | 1 | — | 0170-catalogs.js |
| syntaxText | 13932 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13943 | 4 | — | 0170-catalogs.js |
| useItem | 13947 | 5 | — | 0170-catalogs.js |
| unitText | 13990 | 5 | — | 0170-catalogs.js |
| loadSugData | 13995 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14002 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14030 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14046 | 15 | — | 0170-catalogs.js |
| unitsIn | 14063 | 14 | — | 0170-catalogs.js |
| unitNote | 14077 | 1 | — | 0170-catalogs.js |
| conversionChips | 14117 | 13 | — | 0170-catalogs.js |
| nameChips | 14132 | 40 | — | 0170-catalogs.js |
| ownChips | 14173 | 7 | — | 0170-catalogs.js |
| unitCategory | 14181 | 4 | — | 0170-catalogs.js |
| showSuggest | 14185 | 11 | — | 0170-catalogs.js |
| applySuggest | 14197 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14223 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14265 | 62 | — | 0170-catalogs.js |
| argContext | 14333 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14351 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14388 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14422 | 1 | — | 0180-plot.js |
| topParts | 14424 | 12 | — | 0180-plot.js |
| topEquals | 14437 | 9 | — | 0180-plot.js |
| polarText | 14447 | 1 | — | 0180-plot.js |
| lineItems | 14449 | 28 | — | 0180-plot.js |
| equal2dKey | 14481 | 1 | — | 0180-plot.js |
| equal2dFor | 14482 | 9 | — | 0180-plot.js |
| plotItems | 14491 | 7 | — | 0180-plot.js |
| itemDefines | 14501 | 1 | — | 0180-plot.js |
| boxKind | 14516 | 1 | — | 0180-plot.js |
| tRange | 14518 | 1 | — | 0180-plot.js |
| sampleCurve | 14520 | 28 | — | 0180-plot.js |
| marchCells | 14550 | 48 | — | 0180-plot.js |
| gridAxis | 14598 | 1 | — | 0180-plot.js |
| computeImplicit | 14600 | 50 | — | 0180-plot.js |
| implicitWindow | 14651 | 8 | — | 0180-plot.js |
| shownExpr | 14662 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14674 | 1 | — | 0190-sliders.js |
| fkLetters | 14677 | 4 | — | 0190-sliders.js |
| sliderLetters | 14681 | 10 | — | 0190-sliders.js |
| withSliders | 14692 | 4 | — | 0190-sliders.js |
| sliderOf | 14699 | 9 | — | 0190-sliders.js |
| sliderSet | 14708 | 5 | — | 0190-sliders.js |
| sliderValues | 14713 | 5 | — | 0190-sliders.js |
| sliderShown | 14718 | 1 | — | 0190-sliders.js |
| sliderBox | 14721 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14849 | 22 | — | 0190-sliders.js |
| sliderGif | 14873 | 39 | — | 0190-sliders.js |
| frameWithBand | 14913 | 12 | — | 0190-sliders.js |
| closedCurve | 14927 | 6 | — | 0190-sliders.js |
| selfCrossings | 14939 | 35 | — | 0190-sliders.js |
| crossesItself | 14974 | 40 | — | 0190-sliders.js |
| polarCover | 15023 | 42 | — | 0190-sliders.js |
| overlapShare | 15065 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15105 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15136 | 1 | — | 0190-sliders.js |
| curveValue | 15137 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15158 | 23 | — | 0190-sliders.js |
| computeCurves | 15181 | 12 | — | 0190-sliders.js |
| curvesBox | 15194 | 8 | — | 0190-sliders.js |
| drawCurves | 15202 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15222 | 10 | — | 0190-sliders.js |
| openPlot | 15232 | 213 | — | 0190-sliders.js |
| openPlotWith | 15453 | 30 | — | 0190-sliders.js |
| askEngine | 15488 | 4 | — | 0190-sliders.js |
| askNumber | 15497 | 4 | — | 0190-sliders.js |
| askText | 15503 | 1 | — | 0190-sliders.js |
| withoutC | 15507 | 8 | — | 0190-sliders.js |
| applyPending | 15516 | 45 | — | 0190-sliders.js |
| compute | 15575 | 100 | — | 0190-sliders.js |
| autoView | 15675 | 58 | — | 0190-sliders.js |
| ctlRoom | 15734 | 4 | — | 0190-sliders.js |
| withoutRoom | 15739 | 5 | — | 0190-sliders.js |
| gifRoom | 15745 | 5 | — | 0190-sliders.js |
| niceStep | 15750 | 6 | — | 0190-sliders.js |
| fmt | 15757 | 7 | — | 0190-sliders.js |
| gridValues | 15766 | 8 | — | 0190-sliders.js |
| viewOk | 15775 | 4 | — | 0190-sliders.js |
| draw | 15779 | 108 | — | 0190-sliders.js |
| gripX | 15889 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15890 | 28 | — | 0190-sliders.js |
| shortValue | 15920 | 10 | — | 0190-sliders.js |
| zoom | 15930 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15961 | 134 | — | 0190-sliders.js |
| showPoint | 16095 | 22 | — | 0190-sliders.js |
| setItems | 16118 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16150 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16198 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16199 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16204 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16223 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16227 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16228 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16243 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16272 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16286 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16311 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16374 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16379 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16380 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16386 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16398 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16412 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16418 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16427 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16453 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16471 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16495 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16507 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16516 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16529 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16549 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16572 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16582 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16596 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16624 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16630 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16654 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16674 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16697 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16703 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16711 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16733 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16764 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16770 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16780 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16812 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16832 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16834 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16844 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16862 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16870 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16879 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16909 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16921 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16934 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16936 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16941 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16947 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16948 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16950 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16951 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16958 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16968 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16976 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17028 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17049 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17054 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17062 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17077 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17109 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17178 | 65 | — | 0230-area.js |
| syncAreaBox | 17244 | 8 | — | 0230-area.js |
| setAreaOpen | 17254 | 11 | — | 0230-area.js |
| revToggled | 17267 | 11 | — | 0230-area.js |
| revFailed | 17286 | 6 | — | 0230-area.js |
| revLit | 17292 | 1 | — | 0230-area.js |
| revTo3d | 17293 | 25 | — | 0230-area.js |
| revHint | 17320 | 13 | — | 0230-area.js |
| revReady | 17335 | 7 | — | 0230-area.js |
| buildShapes | 17346 | 27 | — | 0230-area.js |
| buildShapes2d | 17373 | 1 | — | 0230-area.js |
| drawShape2d | 17376 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17388 | 23 | — | 0230-area.js |
| areaG | 17411 | 1 | — | 0230-area.js |
| areaTyped | 17415 | 1 | — | 0230-area.js |
| areaPairChanged | 17416 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17488 | 16 | — | 0230-area.js |
| findCrossings | 17508 | 52 | — | 0230-area.js |
| crossingsOver | 17563 | 12 | — | 0230-area.js |
| placeDigits | 17578 | 1 | — | 0230-area.js |
| short | 17579 | 1 | — | 0230-area.js |
| splitRoots | 17581 | 8 | — | 0230-area.js |
| computeArea | 17592 | 12 | — | 0230-area.js |
| areaNotDrawn | 17605 | 10 | — | 0230-area.js |
| areaKey | 17616 | 4 | — | 0230-area.js |
| showAreaMode | 17620 | 7 | — | 0230-area.js |
| setAreaMode | 17627 | 11 | — | 0230-area.js |
| revealArea | 17639 | 9 | — | 0230-area.js |
| computeAreaOnly | 17649 | 95 | — | 0230-area.js |
| seriesY | 17746 | 11 | — | 0230-area.js |
| drawArea | 17757 | 88 | — | 0230-area.js |
| fmtK | 17846 | 5 | — | 0230-area.js |
| revState | 17852 | 4 | — | 0230-area.js |
| revUndoable | 17856 | 12 | — | 0230-area.js |
| revRestore | 17868 | 7 | — | 0230-area.js |
| revOpen | 17876 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17895 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17896 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17898 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17903 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17915 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17918 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17931 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17946 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17995 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18002 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18009 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18020 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18043 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18064 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18078 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18088 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18092 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18147 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18149 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18295 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18322 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18413 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18559 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18591 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18604 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18620 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18621 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18623 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18635 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18648 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18655 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18659 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18670 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18876 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18893 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19059 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19077 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19080 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19104 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19124 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19131 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19156 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19169 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19235 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19348 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19383 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19396 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19426 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19448 | 1 | — | 0260-volume.js |
| shapeTo3d | 19450 | 7 | — | 0260-volume.js |
| buildVolume3d | 19457 | 146 | — | 0260-volume.js |
| volumeAuto | 19605 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19617 | 7 | — | 0260-volume.js |
| drawSphere | 19626 | 26 | — | 0260-volume.js |
| clearVolume | 19653 | 8 | — | 0260-volume.js |
| setVolumeShade | 19663 | 15 | — | 0260-volume.js |
| solidNow | 19686 | 7 | — | 0260-volume.js |
| showSolidValues | 19693 | 17 | — | 0260-volume.js |
| solidRefresh | 19711 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19716 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19723 | 30 | — | 0260-volume.js |
| volumeSetup | 19754 | 10 | — | 0260-volume.js |
| realRegion | 19774 | 10 | — | 0260-volume.js |
| findRealRegion | 19784 | 58 | — | 0260-volume.js |
| signChanges | 19843 | 9 | — | 0260-volume.js |
| polar | 19852 | 1 | — | 0260-volume.js |
| regionExpr | 19855 | 6 | — | 0260-volume.js |
| regionNumeric | 19863 | 10 | — | 0260-volume.js |
| regionDigits | 19874 | 1 | — | 0260-volume.js |
| regionExact | 19880 | 1 | — | 0260-volume.js |
| regionIntegral | 19883 | 8 | — | 0260-volume.js |
| aboutValue | 19892 | 1 | — | 0260-volume.js |
| computeVolume | 19895 | 32 | — | 0260-volume.js |
| encOffer | 19930 | 9 | — | 0260-volume.js |
| computeSurface | 19941 | 71 | — | 0260-volume.js |
| encD | 20035 | 1 | — | 0260-volume.js |
| encGrid | 20037 | 5 | — | 0260-volume.js |
| encParts | 20043 | 22 | — | 0260-volume.js |
| encEdge | 20067 | 14 | — | 0260-volume.js |
| nearSimples | 20082 | 12 | — | 0260-volume.js |
| nearSimple | 20094 | 1 | — | 0260-volume.js |
| shiftSq | 20096 | 1 | — | 0260-volume.js |
| encValues | 20098 | 1 | — | 0260-volume.js |
| encRound | 20100 | 39 | — | 0260-volume.js |
| encRect | 20141 | 33 | — | 0260-volume.js |
| encSum | 20176 | 28 | — | 0260-volume.js |
| encNumeric | 20206 | 6 | — | 0260-volume.js |
| encText | 20213 | 12 | — | 0260-volume.js |
| encExpr | 20227 | 13 | — | 0260-volume.js |
| encIntegral | 20242 | 20 | — | 0260-volume.js |
| encRegion | 20265 | 34 | — | 0260-volume.js |
| computeEnclosed | 20300 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20390 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20391 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20404 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20416 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20437 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20439 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20539 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20612 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20629 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20629 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20631 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20639 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20654 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20662 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20668 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20703 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20713 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20725 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20809 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20815 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20824 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20903 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20905 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20914 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20939 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20970 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21036 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21056 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21069 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21080 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21081 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21087 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21145 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21146 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21146 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21147 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21148 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21149 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21150 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21187 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21201 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21202 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21208 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21232 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21241 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21276 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21283 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21286 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21293 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21311 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21318 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21346 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21352 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21353 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21543 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21556 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21606 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21614 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21630 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21664 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21682 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21683 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21690 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21696 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21708 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21713 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21728 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21747 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21768 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21818 | 10 | — | 0290-3d-plot-1.js |
| labText | 21829 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21832 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21833 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21844 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21859 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21864 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21883 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21898 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21927 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21929 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21931 | 1 | — | 0290-3d-plot-1.js |
| digits | 21933 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21943 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21947 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21954 | 29 | — | 0290-3d-plot-1.js |
| digText | 21984 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21993 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21995 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21997 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22001 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22013 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22093 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22102 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22118 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22125 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22300 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22327 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22356 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22377 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22389 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22402 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22415 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22473 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22476 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22505 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22583 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22614 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22655 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22700 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22707 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22713 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22722 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22727 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22733 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22734 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22735 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22739 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22740 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22741 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22749 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22801 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22825 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22882 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22912 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22945 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22969 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22976 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23035 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23042 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23253 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23272 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23315 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23318 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23319 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23321 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23325 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23331 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23446 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23495 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23515 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23650 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23663 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23720 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23841 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24006 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24049 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24250 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24271 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24273 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24284 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24303 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24334 | 1 | — | 0310-3d-plot-3.js |
| pp | 24336 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24339 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24346 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24356 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24363 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24401 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24441 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24449 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24456 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24486 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24488 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24495 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24512 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24526 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24601 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24716 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24786 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24815 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24868 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24893 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24952 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24964 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25216 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25220 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26009 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26022 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26043 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26074 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26294 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26295 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26297 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26306 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26307 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26311 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26319 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26320 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26326 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26337 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26338 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26351 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26384 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26398 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26418 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26440 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26463 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26483 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26500 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26505 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26511 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26525 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26526 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26551 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26577 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26591 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26616 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26626 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26636 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26663 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27210 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27216 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27220 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27221 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27222 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27228 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27247 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27305 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27309 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27315 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27323 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27336 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27550 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27607 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27610 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27613 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27614 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27615 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27641 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27648 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27660 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27669 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27689 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27712 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27718 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27722 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27741 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27779 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27823 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27857 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27859 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27860 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27866 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27868 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27880 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27893 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27905 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27916 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27935 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27948 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27970 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27977 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27989 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27994 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28039 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28067 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28082 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28130 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28378 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28403 | 14 | — | 0380-user-definitions.js |
| noteNames | 28418 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28437 | 8 | — | 0380-user-definitions.js |
| noArgument | 28446 | 1 | — | 0380-user-definitions.js |
| savedForm | 28448 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28453 | 30 | — | 0380-user-definitions.js |
| renameDef | 28487 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28498 | 5 | — | 0380-user-definitions.js |
| defsNow | 28554 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28560 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28576 | 1 | — | 0380-user-definitions.js |
| openDefs | 28577 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28732 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28740 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28759 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28794 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28805 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28806 | 5 | — | 0400-history-search-selection.js |
| againFor | 28814 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28821 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28828 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28838 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28842 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28890 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28902 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28923 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28935 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28948 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28961 | 1 | — | 0400-history-search-selection.js |
| selParts | 28965 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28974 | 46 | — | 0400-history-search-selection.js |
| selKey | 29025 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29026 | 26 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29053 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29082 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29090 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29119 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29126 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29140 | 15 | — | 0400-history-search-selection.js |
| putSum | 29156 | 37 | — | 0400-history-search-selection.js |
| selMore | 29193 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29231 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29236 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29248 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29249 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29265 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29274 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29312 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29326 | 7 | — | 0410-memory-keys.js |
| showMemory | 29333 | 12 | — | 0410-memory-keys.js |
| memOp | 29351 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29371 | 1 | — | 0410-memory-keys.js |
| memRecall | 29380 | 3 | — | 0410-memory-keys.js |
| memAdd | 29385 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29459 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29464 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29479 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29497 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29512 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29529 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29534 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29551 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29561 | 5 | — | 0420-what-is-new.js |
| CARDS | 29568 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29579 | 5 | — | 0420-what-is-new.js |
| closeNews | 29586 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29587 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29631 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29654 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29655 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29658 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29669 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29671 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29699 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29705 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29713 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29718 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29727 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29777 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29779 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29795 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29805 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29815 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29823 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29825 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29846 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29868 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29886 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29895 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29912 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29915 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29921 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29930 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29940 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29951 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29976 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29980 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29987 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30008 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30009 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30023 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30029 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30035 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30050 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30154 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30161 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30189 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30195 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30204 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30211 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30218 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30224 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30229 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30234 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30235 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30236 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30245 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30250 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30261 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30268 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30292 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30295 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30309 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30310 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30319 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30350 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30360 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30365 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30368 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30371 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30375 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30386 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30405 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30659 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30676 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30678 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30686 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30690 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30697 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30706 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30713 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30720 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30743 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30744 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30748 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30760 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30774 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30836 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30869 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30956 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30973 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30978 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30984 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31022 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31024 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31026 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31029 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31036 | 1 | — | 0440-everyday-calculations.js |
| grown | 31039 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31044 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31158 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31160 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31200 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31207 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31209 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31210 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31212 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31212 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31214 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31216 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31219 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31223 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31223 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31225 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31226 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31227 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31229 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31231 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31244 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31248 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31249 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31253 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31313 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31321 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31328 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31343 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31407 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31506 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31580 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31631 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31708 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31752 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31762 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31824 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31831 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31833 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31853 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31854 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31855 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31857 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31860 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31861 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31907 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31922 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31926 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31932 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31938 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31985 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32001 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32003 | 5 | — | 0460-statistics-1.js |
| statNum | 32009 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32024 | 5 | — | 0460-statistics-1.js |
| statVal | 32033 | 4 | — | 0460-statistics-1.js |
| statPlain | 32045 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32056 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32068 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32080 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32093 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32100 | 4 | — | 0460-statistics-1.js |
| statMedian | 32110 | 1 | — | 0460-statistics-1.js |
| statSum | 32114 | 5 | — | 0460-statistics-1.js |
| statDevs | 32121 | 4 | — | 0460-statistics-1.js |
| statOne | 32126 | 17 | — | 0460-statistics-1.js |
| allSame | 32146 | 1 | — | 0460-statistics-1.js |
| statLine | 32149 | 17 | — | 0460-statistics-1.js |
| statR2 | 32169 | 9 | — | 0460-statistics-1.js |
| statModels | 32179 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32304 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32318 | 1 | — | 0460-statistics-1.js |
| notePut | 32319 | 1 | — | 0460-statistics-1.js |
| noteSum | 32320 | 1 | — | 0460-statistics-1.js |
| cellPut | 32323 | 1 | — | 0460-statistics-1.js |
| cellSum | 32324 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32325 | 21 | — | 0460-statistics-1.js |
| slipKey | 32374 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32376 | 155 | — | 0460-statistics-1.js |
| importDecode | 32548 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32566 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32587 | 7 | — | 0460-statistics-1.js |
| importParse | 32595 | 33 | — | 0460-statistics-1.js |
| importFailText | 32628 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32642 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32657 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32733 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32757 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32763 | 2 | — | 0460-statistics-1.js |
| noteWord | 32767 | 1 | — | 0460-statistics-1.js |
| noteUses | 32769 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32783 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33496 | 9 | — | 0470-statistics-2.js |
| DISTS | 33506 | 7 | — | 0470-statistics-2.js |
| distCheck | 33515 | 7 | — | 0470-statistics-2.js |
| distPdf | 33523 | 14 | — | 0470-statistics-2.js |
| distMoments | 33558 | 7 | — | 0470-statistics-2.js |
| distRange | 33565 | 8 | — | 0470-statistics-2.js |
| distExpr | 33579 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33594 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33614 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33657 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33685 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33701 | 8 | — | 0470-statistics-2.js |
| tickNum | 33709 | 1 | — | 0470-statistics-2.js |
| binStep | 33713 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33724 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33726 | 1 | — | 0470-statistics-2.js |
| statsNow | 33732 | 1 | — | 0470-statistics-2.js |
| statsWith | 33739 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33751 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33774 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33788 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34544 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34550 | 5 | — | 0470-statistics-2.js |
| unitKind | 34568 | 1 | — | 0470-statistics-2.js |
| convUnits | 34571 | 1 | — | 0470-statistics-2.js |
| unitShort | 34573 | 1 | — | 0470-statistics-2.js |
| unitName | 34575 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34577 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34578 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34580 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34582 | 4 | — | 0470-statistics-2.js |
| plainText | 34592 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34594 | 6 | — | 0470-statistics-2.js |
| currencySign | 34601 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34608 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34614 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34616 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34619 | 1 | — | 0470-statistics-2.js |
| unitParts | 34621 | 13 | — | 0470-statistics-2.js |
| unitWords | 34635 | 1 | — | 0470-statistics-2.js |
| unitFind | 34637 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34659 | 33 | — | 0470-statistics-2.js |
| openConverter | 34694 | 5 | — | 0470-statistics-2.js |
| convertPane | 34706 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34713 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35177 | 7 | — | 0480-tools-1.js |
| toolTexts | 35189 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35202 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35211 | 4 | — | 0480-tools-1.js |
| toolMoment | 35220 | 1 | — | 0480-tools-1.js |
| toolCopy | 35221 | 1 | — | 0480-tools-1.js |
| toolKeep | 35222 | 1 | — | 0480-tools-1.js |
| toolMemo | 35224 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35225 | 1 | — | 0480-tools-1.js |
| itApi | 35226 | 8 | — | 0480-tools-1.js |
| loadCAD | 35235 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35241 | 4 | — | 0480-tools-1.js |
| cadApi | 35245 | 12 | — | 0480-tools-1.js |
| openCAD | 35257 | 4 | — | 0480-tools-1.js |
| pickCad | 35263 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35288 | 8 | — | 0480-tools-1.js |
| cadArrived | 35296 | 26 | — | 0480-tools-1.js |
| loadAR | 35323 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35326 | 4 | — | 0480-tools-1.js |
| arApi | 35332 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35339 | 3 | — | 0480-tools-1.js |
| loadTech | 35345 | 4 | — | 0480-tools-1.js |
| jsonOf | 35349 | 1 | — | 0480-tools-1.js |
| techApi | 35350 | 23 | — | 0480-tools-1.js |
| openTech | 35373 | 3 | — | 0480-tools-1.js |
| openToolLine | 35377 | 1 | — | 0480-tools-1.js |
| itKindOf | 35382 | 17 | — | 0480-tools-1.js |
| itWork | 35399 | 4 | — | 0480-tools-1.js |
| itPreview | 35404 | 8 | — | 0480-tools-1.js |
| itCommit | 35413 | 13 | — | 0480-tools-1.js |
| updateItBand | 35429 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35445 | 3 | — | 0480-tools-1.js |
| useTool | 35448 | 12 | — | 0480-tools-1.js |
| toolRow | 35460 | 5 | — | 0480-tools-1.js |
| openTools | 35466 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35536 | 2 | — | 0480-tools-1.js |
| PV | 35539 | 23 | — | 0480-tools-1.js |
| PHYS | 35564 | 146 | — | 0480-tools-1.js |
| typedSig | 35712 | 8 | — | 0480-tools-1.js |
| sigRound | 35724 | 17 | — | 0480-tools-1.js |
| unitShow | 35742 | 1 | — | 0480-tools-1.js |
| supNum | 35743 | 1 | — | 0480-tools-1.js |
| unitDim | 35746 | 8 | — | 0480-tools-1.js |
| closedExpr | 35757 | 1 | — | 0480-tools-1.js |
| physValue | 35758 | 16 | — | 0480-tools-1.js |
| physParse | 35775 | 6 | — | 0480-tools-1.js |
| physAsk | 35794 | 1 | — | 0480-tools-1.js |
| physGate | 35796 | 25 | — | 0480-tools-1.js |
| physSolve | 35821 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35873 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36070 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36071 | 1 | — | 0480-tools-1.js |
| prRng | 36074 | 5 | — | 0480-tools-1.js |
| prGcd | 36079 | 1 | — | 0480-tools-1.js |
| prQ | 36080 | 1 | — | 0480-tools-1.js |
| prQtext | 36081 | 1 | — | 0480-tools-1.js |
| prPoly | 36084 | 9 | — | 0480-tools-1.js |
| prMake | 36094 | 75 | — | 0480-tools-1.js |
| prSteps | 36170 | 1 | — | 0480-tools-1.js |
| prAsk | 36171 | 6 | — | 0480-tools-1.js |
| prAnswer | 36178 | 8 | — | 0480-tools-1.js |
| prParts | 36187 | 7 | — | 0480-tools-1.js |
| prJudge | 36195 | 23 | — | 0480-tools-1.js |
| prHint | 36219 | 11 | — | 0480-tools-1.js |
| prRedo | 36230 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36231 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36232 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36236 | 2 | — | 0480-tools-1.js |
| prIsIT | 36238 | 1 | — | 0480-tools-1.js |
| prSub | 36239 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36240 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36241 | 76 | — | 0480-tools-1.js |
| prAskIT | 36317 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36343 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36355 | 18 | — | 0480-tools-1.js |
| prHintIT | 36374 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36402 | 32 | — | 0480-tools-1.js |
| itGoName | 36550 | 6 | — | 0490-tools-2.js |
| itGo | 36556 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36561 | 23 | — | 0490-tools-2.js |
| openITIndex | 36584 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36598 | 13 | — | 0490-tools-2.js |
| prPrint | 36611 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36621 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36731 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36815 | 1 | — | 0490-tools-2.js |
| cardOf | 36824 | 1 | — | 0490-tools-2.js |
| levelName | 36825 | 1 | — | 0490-tools-2.js |
| openLearn | 36826 | 31 | — | 0490-tools-2.js |
| cardGraph | 36858 | 37 | — | 0490-tools-2.js |
| cardExample | 36899 | 18 | — | 0490-tools-2.js |
| cardSection | 36917 | 1 | — | 0490-tools-2.js |
| symLearned | 36934 | 1 | — | 0490-tools-2.js |
| symDictInto | 36935 | 25 | — | 0490-tools-2.js |
| symExample | 36964 | 7 | — | 0490-tools-2.js |
| symSlider | 36972 | 28 | — | 0490-tools-2.js |
| openSymCard | 37001 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37028 | 33 | — | 0490-tools-2.js |
| openCard | 37062 | 35 | — | 0490-tools-2.js |
| autoArgs | 37098 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37099 | 27 | — | 0490-tools-2.js |
| keyWhere | 37130 | 8 | — | 0490-tools-2.js |
| howShown | 37138 | 1 | — | 0490-tools-2.js |
| howGo | 37139 | 1 | — | 0490-tools-2.js |
| howRow | 37140 | 9 | — | 0490-tools-2.js |
| cardForLine | 37150 | 24 | — | 0490-tools-2.js |
| cardKeys | 37175 | 1 | — | 0490-tools-2.js |
| cardHow | 37180 | 7 | — | 0490-tools-2.js |
| lsE | 37188 | 1 | — | 0490-tools-2.js |
| lsS | 37189 | 1 | — | 0490-tools-2.js |
| ownText | 37191 | 1 | — | 0490-tools-2.js |
| lessonFill | 37202 | 10 | — | 0490-tools-2.js |
| prHow | 37214 | 1 | — | 0490-tools-2.js |
| unitSheet | 37217 | 10 | — | 0490-tools-2.js |
| newestLine | 37230 | 1 | — | 0490-tools-2.js |
| openToolId | 37231 | 1 | — | 0490-tools-2.js |
| open3dTry | 37233 | 7 | — | 0490-tools-2.js |
| needLine | 37240 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37241 | 36 | — | 0490-tools-2.js |
| openAppCard | 37277 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37296 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37301 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37309 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37319 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37353 | 8 | — | 0500-lists.js |
| openLists | 37361 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37385 | 2 | — | 0510-result-actions.js |
| copyActs | 37387 | 1 | — | 0510-result-actions.js |
| valueSheet | 37388 | 6 | — | 0510-result-actions.js |
| resultSheet | 37402 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37415 | 7 | — | 0510-result-actions.js |
| keepResult | 37430 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37440 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37624 | 24 | — | 0520-settings.js |
| openSettings | 37648 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37857 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37899 | 1 | — | 0520-settings.js |
| updateChips | 37900 | 12 | — | 0520-settings.js |
| fitBar | 37920 | 6 | — | 0520-settings.js |
| fitEntry | 37946 | 33 | — | 0520-settings.js |
| fieldInSight | 37981 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37991 | 10 | — | 0520-settings.js |
| precisionOther | 38002 | 6 | — | 0520-settings.js |
| cycle | 38008 | 7 | — | 0520-settings.js |
| quickNow | 38019 | 1 | — | 0520-settings.js |
| quickSheet | 38020 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38042 | 6 | — | 0520-settings.js |
| saveSettings | 38053 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38071 | 5 | — | 0530-about.js |
| shareApp | 38077 | 6 | — | 0530-about.js |
| sendFeedback | 38085 | 9 | — | 0530-about.js |
| openAbout | 38094 | 53 | — | 0530-about.js |
| loadLicenses | 38148 | 10 | — | 0530-about.js |
| openLicenses | 38158 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38187 | 1 | — | 0540-pro.js |
| proPrompt | 38193 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38230 | 5 | — | 0540-pro.js |
| openTerms | 38238 | 1 | — | 0540-pro.js |
| cautionLine | 38244 | 4 | — | 0540-pro.js |
| joinSentences | 38249 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38254 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38266 | 1 | — | 0540-pro.js |
| PRO_LINE | 38268 | 24 | — | 0540-pro.js |
| PRO_INFO | 38293 | 32 | — | 0540-pro.js |
| proFeatures | 38329 | 7 | — | 0540-pro.js |
| proIco | 38359 | 6 | — | 0540-pro.js |
| freeFeatures | 38366 | 6 | — | 0540-pro.js |
| openPro | 38372 | 7 | — | 0540-pro.js |
| proStrip | 38383 | 18 | — | 0540-pro.js |
| fillPro | 38401 | 78 | — | 0540-pro.js |
| buyPro | 38479 | 4 | — | 0540-pro.js |
| restorePro | 38483 | 5 | — | 0540-pro.js |
| proChanged | 38489 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38505 | 30 | — | 0550-export.js |
| plainNumber | 38540 | 4 | — | 0550-export.js |
| clearHistImport | 38552 | 4 | histImport | 0550-export.js |
| importHistory | 38556 | 6 | histImport | 0550-export.js |
| csvContext | 38577 | 6 | — | 0550-export.js |
| readContext | 38583 | 13 | — | 0550-export.js |
| mapSnapshot | 38596 | 1 | — | 0550-export.js |
| fitFormOk | 38601 | 1 | — | 0550-export.js |
| histArith | 38602 | 1 | — | 0550-export.js |
| histValueOk | 38603 | 1 | — | 0550-export.js |
| saysExact | 38606 | 1 | — | 0550-export.js |
| keptValueOk | 38607 | 1 | — | 0550-export.js |
| histDec | 38615 | 1 | — | 0550-export.js |
| histValueCell | 38634 | 1 | — | 0550-export.js |
| histSolFits | 38637 | 9 | — | 0550-export.js |
| histValueFits | 38649 | 21 | — | 0550-export.js |
| histToolFromFile | 38674 | 15 | — | 0550-export.js |
| exprForm | 38693 | 1 | — | 0550-export.js |
| histKeyExpr | 38694 | 1 | — | 0550-export.js |
| histFromComma | 38696 | 7 | — | 0550-export.js |
| histFromFile | 38707 | 6 | — | 0550-export.js |
| histExprFromFile | 38716 | 4 | — | 0550-export.js |
| histMinute | 38722 | 1 | — | 0550-export.js |
| histFileSame | 38735 | 23 | — | 0550-export.js |
| histAnswerKey | 38761 | 6 | — | 0550-export.js |
| histSameLine | 38770 | 2 | — | 0550-export.js |
| renumberRead | 38776 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38791 | 6 | — | 0550-export.js |
| parseHistoryFile | 38798 | 102 | — | 0550-export.js |
| histCsvKey | 38926 | 1 | — | 0550-export.js |
| readHistoryFile | 38935 | 85 | histPinned | 0550-export.js |
| historyFileText | 39024 | 1 | — | 0550-export.js |
| exportHistory | 39027 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39051 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39056 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39064 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39074 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39080 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39089 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39107 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39137 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39160 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39172 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39183 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39224 | 7 | — | 0570-back-pause.js |
| resetKeys | 39235 | 5 | — | 0570-back-pause.js |
| resetSheet | 39240 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39265 | 12 | — | 0570-back-pause.js |
| undoReady | 39279 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39283 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39285 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39288 | 7 | — | 0570-back-pause.js |
| resetAll | 39295 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39325 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39334 | 23 | — | 0570-back-pause.js |
| defsOf | 39357 | 1 | — | 0570-back-pause.js |
| namesGone | 39359 | 10 | — | 0570-back-pause.js |
| putBackLater | 39372 | 7 | — | 0570-back-pause.js |
| lostSheet | 39381 | 10 | — | 0570-back-pause.js |
| resetUndo | 39391 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39452 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39461 | 4 | — | 0570-back-pause.js |
| plainObj | 39465 | 1 | — | 0570-back-pause.js |
| keptInner | 39467 | 1 | — | 0570-back-pause.js |
| nameOk | 39469 | 1 | — | 0570-back-pause.js |
| textOk | 39470 | 1 | — | 0570-back-pause.js |
| defVarOk | 39471 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39472 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39475 | 2 | — | 0570-back-pause.js |
| backupValue | 39478 | 57 | — | 0570-back-pause.js |
| backupCheck | 39538 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39587 | 4 | — | 0570-back-pause.js |
| utf8Size | 39612 | 10 | — | 0570-back-pause.js |
| megabytes | 39622 | 1 | — | 0570-back-pause.js |
| groupedInt | 39623 | 1 | — | 0570-back-pause.js |
| backupOver | 39625 | 35 | — | 0570-back-pause.js |
| backupData | 39661 | 24 | — | 0570-back-pause.js |
| backupExport | 39685 | 31 | — | 0570-back-pause.js |
| backupSaved | 39717 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39731 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39749 | 13 | — | 0570-back-pause.js |
| backupArrived | 39763 | 7 | — | 0570-back-pause.js |
| backupSheet | 39771 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39801 | 1 | — | 0570-back-pause.js |
| defineEach | 39803 | 13 | — | 0570-back-pause.js |
| backupApply | 39816 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39867 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39868 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39901 | 3 | — | 0580-boot.js |
| activeSkin | 39904 | 1 | — | 0580-boot.js |
| skinFace | 39906 | 6 | — | 0580-boot.js |
| openSettingAt | 39913 | 8 | — | 0580-boot.js |
| openThemes | 39922 | 5 | — | 0580-boot.js |
| closeSkinTip | 39932 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39933 | 21 | skinTip | 0580-boot.js |
| tellBars | 39957 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39967 | 7 | — | 0580-boot.js |
| addKeyHint | 39975 | 4 | — | 0580-boot.js |
| syncKeyHints | 39979 | 6 | — | 0580-boot.js |
| fitKeyHints | 39987 | 13 | — | 0580-boot.js |
| applyTheme | 40001 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40032 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40057 | 18 | — | 0580-boot.js |
| chooseLanguage | 40078 | 5 | — | 0580-boot.js |
| langAutoLabel | 40084 | 5 | — | 0580-boot.js |
| langAutoNote | 40089 | 1 | — | 0580-boot.js |
| setLanguage | 40090 | 27 | — | 0580-boot.js |
| laterScript | 40146 | 23 | — | 0580-boot.js |
| holdTaps | 40171 | 18 | — | 0580-boot.js |
| readKatex | 40190 | 19 | — | 0580-boot.js |
| wordsMoved | 40213 | 7 | — | 0580-boot.js |
| afterStart | 40220 | 1 | — | 0580-boot.js |
| boot | 40221 | 38 | — | 0580-boot.js |
| startEngine | 40261 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40263 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40310 | 7 | — | 0580-boot.js |
