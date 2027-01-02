# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,297、ページの関数の一番上の関数 1,848、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25178 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33746 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32741 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26621 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5995 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34671 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30363 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24922 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28088 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15190 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27294 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37603 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18628 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24007 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9993 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21311 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35831 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23000 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22083 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18851 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12547 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23799 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32334 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28535 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19415 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35522 | 146 | tools | 0480-tools-1.js |
| revShells | 18107 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18371 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5293 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15919 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12718 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2922 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1962 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1783 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11737 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1969 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2480 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28716 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9118 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28859 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32613 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1966 | 63 | 2 | keepLine, releaseKept |
| histSel | 1943 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1971 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13921 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1945 | 5 | 2 | memAdd, memOp |
| backupTip | 39820 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1943 | 4 | 2 | closeNews, showNews |
| fromBand | 1972 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5917 | 4 | 2 | commit, commitWork |
| stopping | 5917 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39885 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1971 | 2 | 2 | liveCell, liveCellOff |
| refitT | 971 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1057 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3735 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5917 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13231 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13921 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38503 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39125 | 1 | 2 | fileSaved, saveText |
| S | 1020 | 80 | 1 | openSettings |
| NF | 1089 | 46 | 1 | applyNumFmt |
| commaMode | 1089 | 32 | 1 | applyNumFmt |
| engineReady | 3735 | 13 | 1 | tryEngine |
| ansNos | 1801 | 10 | 1 | setAnsNos |
| PRO | 1341 | 6 | 1 | proChanged |
| dualKeys | 2480 | 6 | 1 | applyDualKeys |
| rpnKeys | 2435 | 5 | 1 | buildKeypad |
| digitsSeen | 29772 | 4 | 1 | digitsMark |
| histQuery | 1943 | 3 | 1 | closeHistSearch |
| liveRes | 1970 | 3 | 1 | showPreview |
| histReveal | 1975 | 3 | 1 | revealHistLine |
| histTouching | 1985 | 3 | 1 | histTouchEnd |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 38015 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2594 | 2 | 1 | progBand |
| rpnEl | 2794 | 2 | 1 | rpnPaint |
| previewTimer | 3735 | 2 | 1 | exprChanged |
| busyTimer | 5917 | 2 | 1 | commitWork |
| flashTimer | 6288 | 2 | 1 | flashRecorded |
| iRad | 16334 | 2 | 1 | computeCurveSolid |
| engineError | 38015 | 2 | 1 | tryEngine |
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
| makeKey | 2272 | 50 | — | 0080-elements-1.js |
| bindPress | 2325 | 25 | — | 0080-elements-1.js |
| openVarPop | 2353 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2366 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2372 | 1 | — | 0080-elements-1.js |
| symPage | 2376 | 23 | — | 0080-elements-1.js |
| symFindKey | 2401 | 1 | — | 0080-elements-1.js |
| openSymFind | 2402 | 14 | — | 0080-elements-1.js |
| symFields | 2418 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2436 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2482 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2505 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2506 | 12 | — | 0080-elements-1.js |
| setPage | 2518 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2531 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2544 | 9 | — | 0080-elements-1.js |
| progOn | 2564 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2565 | 4 | — | 0080-elements-1.js |
| progType | 2570 | 7 | — | 0080-elements-1.js |
| progInt | 2578 | 5 | — | 0080-elements-1.js |
| progParts | 2583 | 11 | — | 0080-elements-1.js |
| progBand | 2595 | 10 | progEl | 0080-elements-1.js |
| progSave | 2605 | 1 | — | 0080-elements-1.js |
| rpnClean | 2621 | 10 | — | 0080-elements-1.js |
| rpnItem | 2632 | 8 | — | 0080-elements-1.js |
| rpnLine | 2641 | 1 | — | 0080-elements-1.js |
| rpnFill | 2643 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2650 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2657 | 1 | — | 0080-elements-1.js |
| rpnSave | 2659 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2660 | 1 | — | 0080-elements-1.js |
| rpnKey | 2664 | 7 | — | 0080-elements-1.js |
| rpnArg | 2674 | 14 | — | 0080-elements-1.js |
| rpnWork | 2691 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2701 | 1 | — | 0080-elements-1.js |
| rpnTake | 2702 | 16 | — | 0080-elements-1.js |
| rpnOp | 2718 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2743 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2754 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2765 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2771 | 7 | — | 0080-elements-1.js |
| rpnShown | 2782 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2795 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2824 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2827 | 6 | — | 0080-elements-1.js |
| progRefresh | 2834 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2839 | 37 | — | 0080-elements-1.js |
| stepArrow | 2879 | 1 | — | 0080-elements-1.js |
| setExpr | 2914 | 5 | — | 0080-elements-1.js |
| nfOpts | 2923 | 1 | — | 0080-elements-1.js |
| tgt | 2927 | 1 | — | 0080-elements-1.js |
| boxed | 2927 | 1 | — | 0080-elements-1.js |
| targetChanged | 2930 | 1 | — | 0080-elements-1.js |
| boxSelected | 2932 | 1 | — | 0080-elements-1.js |
| stepOver | 2934 | 1 | — | 0080-elements-1.js |
| insert | 2935 | 41 | — | 0080-elements-1.js |
| naturalKey | 2981 | 17 | — | 0080-elements-1.js |
| naturalMove | 3000 | 11 | — | 0080-elements-1.js |
| mlOn | 3019 | 1 | — | 0080-elements-1.js |
| mlSetup | 3029 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3060 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3062 | 1 | — | 0080-elements-1.js |
| mlFromField | 3066 | 23 | — | 0080-elements-1.js |
| mlPlain | 3089 | 5 | — | 0080-elements-1.js |
| mlChanged | 3096 | 9 | — | 0080-elements-1.js |
| mlText | 3105 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3106 | 2 | — | 0080-elements-1.js |
| mlWords | 3109 | 5 | — | 0080-elements-1.js |
| mlInsert | 3115 | 15 | — | 0080-elements-1.js |
| mlAction | 3131 | 8 | — | 0080-elements-1.js |
| action | 3139 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3230 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3344 | 14 | — | 0080-elements-1.js |
| autosize | 3358 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3383 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3390 | 15 | — | 0080-elements-1.js |
| revealX | 3405 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3428 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3467 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3468 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3504 | 1 | — | 0086-key-modes.js |
| kmParen | 3506 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3512 | 5 | — | 0086-key-modes.js |
| kmBuild | 3517 | 12 | — | 0086-key-modes.js |
| firstModes | 3538 | 5 | — | 0086-key-modes.js |
| kmTitle | 3551 | 1 | — | 0086-key-modes.js |
| kmChoose | 3552 | 5 | — | 0086-key-modes.js |
| kmSet | 3557 | 5 | — | 0086-key-modes.js |
| kmSync | 3563 | 24 | — | 0086-key-modes.js |
| kmLeave | 3588 | 1 | — | 0086-key-modes.js |
| focusExpr | 3589 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3603 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3623 | 9 | — | 0090-elements-2.js |
| givenRead | 3639 | 61 | — | 0090-elements-2.js |
| stopped | 3701 | 1 | — | 0090-elements-2.js |
| partOnly | 3703 | 14 | — | 0090-elements-2.js |
| leftOver | 3718 | 4 | — | 0090-elements-2.js |
| normalizeField | 3725 | 7 | — | 0090-elements-2.js |
| draftNow | 3737 | 1 | — | 0090-elements-2.js |
| syncTyping | 3778 | 1 | — | 0090-elements-2.js |
| widthsNow | 3783 | 1 | — | 0090-elements-2.js |
| exprChanged | 3786 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3810 | 1 | — | 0090-elements-2.js |
| asRead | 3811 | 1 | — | 0090-elements-2.js |
| treeProblem | 3834 | 30 | — | 0090-elements-2.js |
| isOpen | 3865 | 1 | — | 0090-elements-2.js |
| updateMathView | 3869 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3902 | 9 | — | 0090-elements-2.js |
| mathMarks | 3914 | 9 | — | 0090-elements-2.js |
| naturalSource | 3929 | 8 | — | 0090-elements-2.js |
| revealAt | 3937 | 10 | — | 0090-elements-2.js |
| revealIn | 3948 | 5 | — | 0090-elements-2.js |
| inputNotes | 3999 | 72 | — | 0090-elements-2.js |
| withNotes | 4073 | 10 | — | 0090-elements-2.js |
| previewFor | 4085 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4110 | 9 | — | 0090-elements-2.js |
| previewRefs | 4122 | 9 | — | 0090-elements-2.js |
| stopPreview | 4133 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4134 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4173 | 17 | — | 0090-elements-2.js |
| resultOf | 4192 | 1 | — | 0090-elements-2.js |
| shownText | 4193 | 6 | — | 0090-elements-2.js |
| displayResult | 4199 | 7 | — | 0090-elements-2.js |
| typedAgain | 4210 | 5 | — | 0090-elements-2.js |
| copyResultText | 4215 | 5 | — | 0090-elements-2.js |
| latexOf | 4223 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4257 | 20 | — | 0090-elements-2.js |
| ungroupText | 4279 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4285 | 4 | — | 0090-elements-2.js |
| resultText | 4289 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4300 | 40 | — | 0090-elements-2.js |
| supText | 4353 | 1 | — | 0090-elements-2.js |
| topApprox | 4355 | 13 | — | 0090-elements-2.js |
| answerWords | 4371 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4379 | 1 | — | 0090-elements-2.js |
| solved | 4380 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4383 | 1 | — | 0090-elements-2.js |
| resultLines | 4393 | 7 | — | 0090-elements-2.js |
| hasUnits | 4401 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4409 | 7 | — | 0090-elements-2.js |
| numberNodes | 4419 | 41 | — | 0090-elements-2.js |
| plainInto | 4461 | 14 | — | 0090-elements-2.js |
| groupText | 4481 | 14 | — | 0090-elements-2.js |
| mathWords | 4499 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4563 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4594 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4631 | 13 | — | 0090-elements-2.js |
| showResult | 4645 | 9 | — | 0090-elements-2.js |
| nearFit | 4654 | 12 | — | 0090-elements-2.js |
| showOnly | 4666 | 20 | — | 0090-elements-2.js |
| showReply | 4686 | 1 | — | 0090-elements-2.js |
| fitLines | 4689 | 37 | — | 0090-elements-2.js |
| isMathWord | 4729 | 1 | — | 0090-elements-2.js |
| mathResult | 4732 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4947 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4948 | 6 | — | 0090-elements-2.js |
| argName | 5034 | 8 | — | 0090-elements-2.js |
| argNames | 5042 | 1 | — | 0090-elements-2.js |
| kindText | 5043 | 7 | — | 0090-elements-2.js |
| lineMessage | 5053 | 1 | — | 0090-elements-2.js |
| localMessage | 5054 | 1 | — | 0090-elements-2.js |
| engineMessage | 5055 | 16 | — | 0090-elements-2.js |
| sayable | 5079 | 1 | — | 0090-elements-2.js |
| POLE | 5080 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5081 | 1 | — | 0090-elements-2.js |
| typedCall | 5083 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5087 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5098 | 1 | — | 0100-giac-1.js |
| casKind | 5102 | 4 | — | 0100-giac-1.js |
| lateReply | 5106 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5108 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5121 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5122 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5132 | 7 | — | 0100-giac-1.js |
| casHint | 5140 | 13 | — | 0100-giac-1.js |
| casLoad | 5156 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5160 | 9 | — | 0100-giac-1.js |
| casFailText | 5171 | 1 | — | 0100-giac-1.js |
| casPlain | 5178 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5179 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5184 | 6 | — | 0100-giac-1.js |
| casChecks | 5193 | 1 | — | 0100-giac-1.js |
| casSame | 5194 | 1 | — | 0100-giac-1.js |
| casClose | 5194 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5195 | 1 | — | 0100-giac-1.js |
| casCheck | 5195 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5202 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5232 | 21 | — | 0100-giac-1.js |
| casAngled | 5258 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5264 | 16 | — | 0100-giac-1.js |
| casSigned | 5283 | 9 | — | 0100-giac-1.js |
| casTry | 5293 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5441 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5464 | 65 | — | 0100-giac-1.js |
| whyNone | 5530 | 6 | — | 0100-giac-1.js |
| topArgs | 5537 | 10 | — | 0100-giac-1.js |
| orderNote | 5549 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5552 | 1 | — | 0100-giac-1.js |
| engineForm | 5553 | 1 | — | 0100-giac-1.js |
| exactAgain | 5564 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5575 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5613 | 15 | — | 0100-giac-1.js |
| quantityName | 5628 | 1 | — | 0100-giac-1.js |
| dimText | 5630 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5642 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5652 | 11 | — | 0100-giac-1.js |
| targetOf | 5664 | 19 | — | 0100-giac-1.js |
| dimSum | 5684 | 1 | — | 0100-giac-1.js |
| powersOf | 5685 | 1 | — | 0100-giac-1.js |
| sourceOf | 5687 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5706 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5707 | 1 | — | 0100-giac-1.js |
| otherKind | 5708 | 1 | — | 0100-giac-1.js |
| nearKind | 5711 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5769 | 25 | — | 0100-giac-1.js |
| showPreview | 5802 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5812 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5813 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5814 | 39 | — | 0100-giac-1.js |
| inchHint | 5856 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5870 | 1 | — | 0100-giac-1.js |
| symbolNote | 5873 | 21 | — | 0100-giac-1.js |
| inNote | 5895 | 4 | — | 0100-giac-1.js |
| inchNote | 5899 | 10 | — | 0100-giac-1.js |
| cutMessage | 5910 | 6 | — | 0100-giac-1.js |
| STARTING | 5917 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5932 | 1 | — | 0100-giac-1.js |
| fieldStep | 5933 | 1 | — | 0100-giac-1.js |
| later | 5934 | 1 | — | 0100-giac-1.js |
| waits | 5935 | 1 | — | 0100-giac-1.js |
| commit | 5956 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5975 | 5 | — | 0100-giac-1.js |
| unanswered | 5982 | 7 | — | 0100-giac-1.js |
| exactCame | 5992 | 3 | — | 0100-giac-1.js |
| commitWork | 5995 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6280 | 1 | — | 0100-giac-1.js |
| keptStale | 6281 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6285 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6289 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6300 | 11 | — | 0100-giac-1.js |
| keepLine | 6311 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6352 | 20 | — | 0100-giac-1.js |
| releaseKept | 6374 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6407 | 1 | — | 0100-giac-1.js |
| keptCut | 6414 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6465 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6490 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6523 | 16 | — | 0100-giac-1.js |
| definitionKept | 6541 | 23 | — | 0100-giac-1.js |
| definitionMade | 6564 | 11 | — | 0100-giac-1.js |
| setInput | 6575 | 13 | — | 0100-giac-1.js |
| hasAns | 6594 | 1 | — | 0110-giac-2.js |
| ansResolved | 6595 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6616 | 7 | — | 0110-giac-2.js |
| announce | 6648 | 7 | — | 0110-giac-2.js |
| formBoxes | 6678 | 1 | — | 0110-giac-2.js |
| cfRow | 6680 | 1 | — | 0110-giac-2.js |
| cfCol | 6681 | 1 | — | 0110-giac-2.js |
| cfOp | 6682 | 1 | — | 0110-giac-2.js |
| cfBig | 6683 | 1 | — | 0110-giac-2.js |
| cfT | 6684 | 1 | — | 0110-giac-2.js |
| cfLbl | 6685 | 1 | — | 0110-giac-2.js |
| textWidth | 6785 | 1 | — | 0110-giac-2.js |
| cfTeX | 6787 | 1 | — | 0110-giac-2.js |
| renderTeX | 6788 | 4 | — | 0110-giac-2.js |
| scanBox | 6796 | 11 | — | 0110-giac-2.js |
| boxText | 6808 | 5 | — | 0110-giac-2.js |
| asUnknown | 6816 | 5 | — | 0110-giac-2.js |
| formUnknown | 6824 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6826 | 9 | — | 0110-giac-2.js |
| formVar | 6836 | 5 | — | 0110-giac-2.js |
| formValue | 6841 | 10 | — | 0110-giac-2.js |
| eqNames | 6852 | 4 | — | 0110-giac-2.js |
| countEq | 6856 | 1 | — | 0110-giac-2.js |
| formProblems | 6858 | 36 | — | 0110-giac-2.js |
| formMissing | 6895 | 9 | — | 0110-giac-2.js |
| openForm | 6905 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7028 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7090 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7114 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7164 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7168 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7203 | 7 | — | 0110-giac-2.js |
| showCellPos | 7210 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7215 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7244 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7254 | 1 | — | 0110-giac-2.js |
| buildEquations | 7255 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7289 | 2 | — | 0110-giac-2.js |
| removeEquation | 7291 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7302 | 6 | — | 0110-giac-2.js |
| eqSide | 7309 | 5 | — | 0110-giac-2.js |
| solveExpr | 7314 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7328 | 4 | — | 0110-giac-2.js |
| closeForm | 7332 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7344 | 4 | — | 0110-giac-2.js |
| focusBox | 7351 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7360 | 11 | — | 0110-giac-2.js |
| formEnter | 7374 | 17 | — | 0110-giac-2.js |
| formChanged | 7391 | 68 | — | 0110-giac-2.js |
| revealResult | 7463 | 14 | — | 0110-giac-2.js |
| formInsert | 7478 | 16 | — | 0110-giac-2.js |
| formCalculate | 7494 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7527 | 8 | — | 0110-giac-2.js |
| formRestore | 7535 | 8 | — | 0110-giac-2.js |
| formRemember | 7544 | 19 | — | 0110-giac-2.js |
| keepDraft | 7566 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7571 | 5 | — | 0110-giac-2.js |
| formStep | 7577 | 14 | — | 0110-giac-2.js |
| formClear | 7591 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7602 | 23 | — | 0110-giac-2.js |
| matrixCells | 7626 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7636 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7649 | 8 | — | 0110-giac-2.js |
| tableIn | 7666 | 18 | — | 0110-giac-2.js |
| splitRow | 7684 | 1 | — | 0110-giac-2.js |
| pasteValue | 7700 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7708 | 10 | — | 0110-giac-2.js |
| pastedValues | 7719 | 7 | — | 0110-giac-2.js |
| pastedCells | 7727 | 8 | — | 0110-giac-2.js |
| pasteText | 7737 | 6 | — | 0110-giac-2.js |
| clipApi | 7746 | 1 | — | 0110-giac-2.js |
| clipShow | 7749 | 4 | — | 0110-giac-2.js |
| clipLook | 7753 | 8 | — | 0110-giac-2.js |
| clipPaste | 7761 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7774 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7843 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7852 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7881 | 27 | — | 0110-giac-2.js |
| parseBlock | 7909 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7923 | 21 | — | 0110-giac-2.js |
| formPaste | 7944 | 28 | — | 0110-giac-2.js |
| splitTop | 7974 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7985 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8028 | 9 | — | 0110-giac-2.js |
| hasX | 8043 | 1 | — | 0110-giac-2.js |
| r6 | 8044 | 1 | — | 0110-giac-2.js |
| eqVars | 8045 | 4 | — | 0110-giac-2.js |
| formGraphable | 8049 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8069 | 12 | — | 0110-giac-2.js |
| around | 8081 | 1 | — | 0110-giac-2.js |
| pairText | 8083 | 1 | — | 0110-giac-2.js |
| formGraph | 8084 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8168 | 11 | — | 0120-giac-3.js |
| plotSystem | 8180 | 15 | — | 0120-giac-3.js |
| matrixRows | 8206 | 15 | — | 0120-giac-3.js |
| graphRoute | 8221 | 39 | — | 0120-giac-3.js |
| graphOf | 8260 | 23 | — | 0120-giac-3.js |
| graphLabel | 8284 | 2 | — | 0120-giac-3.js |
| plottable | 8291 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8303 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8320 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8327 | 1 | — | 0120-giac-3.js |
| beforeClose | 8329 | 4 | — | 0120-giac-3.js |
| selectBox | 8335 | 17 | — | 0120-giac-3.js |
| firstPart | 8354 | 1 | — | 0120-giac-3.js |
| referenceParts | 8368 | 1 | — | 0120-giac-3.js |
| referenceText | 8369 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8370 | 1 | — | 0120-giac-3.js |
| lineRefs | 8372 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8373 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8400 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8422 | 1 | — | 0120-giac-3.js |
| asValue | 8425 | 1 | — | 0120-giac-3.js |
| refsPut | 8427 | 23 | — | 0120-giac-3.js |
| putAns | 8456 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8467 | 1 | — | 0120-giac-3.js |
| isOwnName | 8478 | 1 | — | 0120-giac-3.js |
| ansApart | 8479 | 1 | — | 0120-giac-3.js |
| ansFixed | 8480 | 12 | — | 0120-giac-3.js |
| ansNot | 8492 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8507 | 1 | — | 0120-giac-3.js |
| hasConstant | 8540 | 4 | — | 0120-giac-3.js |
| madeFunction | 8545 | 1 | — | 0120-giac-3.js |
| rowValue | 8547 | 10 | — | 0120-giac-3.js |
| wrapValue | 8562 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8565 | 7 | — | 0120-giac-3.js |
| roundHowText | 8573 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8579 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8585 | 1 | — | 0120-giac-3.js |
| sureZeros | 8590 | 6 | — | 0120-giac-3.js |
| endsOf | 8597 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8601 | 1 | — | 0120-giac-3.js |
| farFrom | 8603 | 8 | — | 0120-giac-3.js |
| halfUlp | 8612 | 1 | — | 0120-giac-3.js |
| keptValue | 8620 | 11 | — | 0120-giac-3.js |
| applyUnc | 8633 | 1 | — | 0120-giac-3.js |
| settlePM | 8638 | 1 | — | 0120-giac-3.js |
| settleUnc | 8643 | 24 | — | 0120-giac-3.js |
| pmRight | 8684 | 1 | — | 0120-giac-3.js |
| lossKind | 8685 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8700 | 1 | — | 0120-giac-3.js |
| lossFound | 8704 | 18 | — | 0120-giac-3.js |
| settleLoss | 8724 | 35 | — | 0120-giac-3.js |
| lossPreview | 8761 | 6 | — | 0120-giac-3.js |
| decParts | 8769 | 1 | — | 0120-giac-3.js |
| sigDigits | 8771 | 1 | — | 0120-giac-3.js |
| roundSig | 8773 | 1 | — | 0120-giac-3.js |
| decAgree | 8775 | 1 | — | 0120-giac-3.js |
| curPrecision | 8777 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8781 | 1 | — | 0120-giac-3.js |
| ansBack | 8797 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8814 | 1 | — | 0120-giac-3.js |
| bigGet | 8820 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8823 | 1 | — | 0120-giac-3.js |
| bigTried | 8824 | 1 | — | 0120-giac-3.js |
| hpGet | 8825 | 1 | — | 0120-giac-3.js |
| selUnc | 8829 | 5 | — | 0120-giac-3.js |
| lineUsable | 8835 | 1 | — | 0120-giac-3.js |
| refApprox | 8837 | 7 | — | 0120-giac-3.js |
| refineRefs | 8848 | 36 | — | 0120-giac-3.js |
| askExact | 8894 | 8 | — | 0120-giac-3.js |
| askValue | 8902 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8918 | 23 | — | 0120-giac-3.js |
| knowSure | 8943 | 26 | — | 0120-giac-3.js |
| sureRefs | 8970 | 6 | — | 0120-giac-3.js |
| lineAgain | 8981 | 1 | — | 0120-giac-3.js |
| ungrouped | 8982 | 1 | — | 0120-giac-3.js |
| bigExact | 8983 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9024 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9036 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9042 | 4 | — | 0120-giac-3.js |
| insertResult | 9047 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9085 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9094 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9096 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9102 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9103 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9111 | 1 | — | 0120-giac-3.js |
| renderHistory | 9119 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9158 | 6 | — | 0120-giac-3.js |
| drawOlder | 9164 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9181 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9185 | 12 | — | 0120-giac-3.js |
| seenExpr | 9198 | 1 | — | 0120-giac-3.js |
| historyItem | 9200 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9265 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9291 | 16 | — | 0120-giac-3.js |
| oneItems | 9314 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9315 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9316 | 11 | — | 0120-giac-3.js |
| oneLines | 9327 | 19 | — | 0120-giac-3.js |
| edgeFade | 9348 | 6 | — | 0120-giac-3.js |
| fadeSel | 9358 | 1 | — | 0120-giac-3.js |
| fadesIn | 9359 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9372 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9385 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9419 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9441 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9442 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9450 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9485 | 1 | — | 0120-giac-3.js |
| historyMenu | 9486 | 93 | — | 0120-giac-3.js |
| functionOfX | 9581 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9590 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9605 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9664 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9674 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9686 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9701 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9706 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9719 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9721 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9734 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9737 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9758 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9764 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9765 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9772 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9802 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9803 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9807 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9826 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9945 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9993 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10183 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10248 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10283 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10304 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11418 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11432 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11441 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11442 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11459 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11463 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11464 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11476 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11486 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11548 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11588 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11721 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11758 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11765 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11766 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11778 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11779 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11780 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11781 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11787 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11816 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11823 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11835 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11844 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11860 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11914 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11955 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11964 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11973 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11982 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11992 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12008 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12016 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12022 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12038 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12042 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12054 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12055 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12057 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12060 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12066 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12082 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12083 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12085 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12092 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12113 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12124 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12135 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12158 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12168 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12178 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12185 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12193 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12194 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12243 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12247 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12259 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12313 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12325 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12343 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12344 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12345 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12345 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12345 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12349 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12360 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12361 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12367 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12384 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12391 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12402 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12410 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12438 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12440 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12454 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12469 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12502 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12516 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12523 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12524 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12542 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12547 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12710 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12721 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12739 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12748 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12769 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12775 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12796 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12802 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12812 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12827 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12860 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12865 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12904 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12932 | 4 | — | 0150-a-line-of-the.js |
| layers | 12936 | 18 | — | 0150-a-line-of-the.js |
| panel | 12956 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 13001 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13076 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13107 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13124 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13175 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13205 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13232 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13237 | 14 | — | 0160-examples.js |
| runStarter | 13251 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13261 | 1 | — | 0160-examples.js |
| useExample | 13403 | 4 | — | 0160-examples.js |
| openExamples | 13407 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13443 | 8 | — | 0170-catalogs.js |
| readCatalog | 13465 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13534 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13542 | 7 | — | 0170-catalogs.js |
| catName | 13590 | 1 | — | 0170-catalogs.js |
| openCatalog | 13760 | 67 | — | 0170-catalogs.js |
| localName | 13832 | 8 | — | 0170-catalogs.js |
| catalogRow | 13840 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13881 | 6 | — | 0170-catalogs.js |
| argSep | 13889 | 1 | — | 0170-catalogs.js |
| syntaxText | 13890 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13901 | 4 | — | 0170-catalogs.js |
| useItem | 13905 | 5 | — | 0170-catalogs.js |
| unitText | 13948 | 5 | — | 0170-catalogs.js |
| loadSugData | 13953 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13960 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13988 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14004 | 15 | — | 0170-catalogs.js |
| unitsIn | 14021 | 14 | — | 0170-catalogs.js |
| unitNote | 14035 | 1 | — | 0170-catalogs.js |
| conversionChips | 14075 | 13 | — | 0170-catalogs.js |
| nameChips | 14090 | 40 | — | 0170-catalogs.js |
| ownChips | 14131 | 7 | — | 0170-catalogs.js |
| unitCategory | 14139 | 4 | — | 0170-catalogs.js |
| showSuggest | 14143 | 11 | — | 0170-catalogs.js |
| applySuggest | 14155 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14181 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14223 | 62 | — | 0170-catalogs.js |
| argContext | 14291 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14309 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14346 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14380 | 1 | — | 0180-plot.js |
| topParts | 14382 | 12 | — | 0180-plot.js |
| topEquals | 14395 | 9 | — | 0180-plot.js |
| polarText | 14405 | 1 | — | 0180-plot.js |
| lineItems | 14407 | 28 | — | 0180-plot.js |
| equal2dKey | 14439 | 1 | — | 0180-plot.js |
| equal2dFor | 14440 | 9 | — | 0180-plot.js |
| plotItems | 14449 | 7 | — | 0180-plot.js |
| itemDefines | 14459 | 1 | — | 0180-plot.js |
| boxKind | 14474 | 1 | — | 0180-plot.js |
| tRange | 14476 | 1 | — | 0180-plot.js |
| sampleCurve | 14478 | 28 | — | 0180-plot.js |
| marchCells | 14508 | 48 | — | 0180-plot.js |
| gridAxis | 14556 | 1 | — | 0180-plot.js |
| computeImplicit | 14558 | 50 | — | 0180-plot.js |
| implicitWindow | 14609 | 8 | — | 0180-plot.js |
| shownExpr | 14620 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14632 | 1 | — | 0190-sliders.js |
| fkLetters | 14635 | 4 | — | 0190-sliders.js |
| sliderLetters | 14639 | 10 | — | 0190-sliders.js |
| withSliders | 14650 | 4 | — | 0190-sliders.js |
| sliderOf | 14657 | 9 | — | 0190-sliders.js |
| sliderSet | 14666 | 5 | — | 0190-sliders.js |
| sliderValues | 14671 | 5 | — | 0190-sliders.js |
| sliderShown | 14676 | 1 | — | 0190-sliders.js |
| sliderBox | 14679 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14807 | 22 | — | 0190-sliders.js |
| sliderGif | 14831 | 39 | — | 0190-sliders.js |
| frameWithBand | 14871 | 12 | — | 0190-sliders.js |
| closedCurve | 14885 | 6 | — | 0190-sliders.js |
| selfCrossings | 14897 | 35 | — | 0190-sliders.js |
| crossesItself | 14932 | 40 | — | 0190-sliders.js |
| polarCover | 14981 | 42 | — | 0190-sliders.js |
| overlapShare | 15023 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15063 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15094 | 1 | — | 0190-sliders.js |
| curveValue | 15095 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15116 | 23 | — | 0190-sliders.js |
| computeCurves | 15139 | 12 | — | 0190-sliders.js |
| curvesBox | 15152 | 8 | — | 0190-sliders.js |
| drawCurves | 15160 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15180 | 10 | — | 0190-sliders.js |
| openPlot | 15190 | 213 | — | 0190-sliders.js |
| openPlotWith | 15411 | 30 | — | 0190-sliders.js |
| askEngine | 15446 | 4 | — | 0190-sliders.js |
| askNumber | 15455 | 4 | — | 0190-sliders.js |
| askText | 15461 | 1 | — | 0190-sliders.js |
| withoutC | 15465 | 8 | — | 0190-sliders.js |
| applyPending | 15474 | 45 | — | 0190-sliders.js |
| compute | 15533 | 100 | — | 0190-sliders.js |
| autoView | 15633 | 58 | — | 0190-sliders.js |
| ctlRoom | 15692 | 4 | — | 0190-sliders.js |
| withoutRoom | 15697 | 5 | — | 0190-sliders.js |
| gifRoom | 15703 | 5 | — | 0190-sliders.js |
| niceStep | 15708 | 6 | — | 0190-sliders.js |
| fmt | 15715 | 7 | — | 0190-sliders.js |
| gridValues | 15724 | 8 | — | 0190-sliders.js |
| viewOk | 15733 | 4 | — | 0190-sliders.js |
| draw | 15737 | 108 | — | 0190-sliders.js |
| gripX | 15847 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15848 | 28 | — | 0190-sliders.js |
| shortValue | 15878 | 10 | — | 0190-sliders.js |
| zoom | 15888 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15919 | 134 | — | 0190-sliders.js |
| showPoint | 16053 | 22 | — | 0190-sliders.js |
| setItems | 16076 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16108 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16156 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16157 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16162 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16181 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16185 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16186 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16201 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16230 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16244 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16269 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16332 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16337 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16338 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16340 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16344 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16356 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16370 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16376 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16385 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16411 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16429 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16453 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16465 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16474 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16487 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16507 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16530 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16538 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16540 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16554 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16582 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16588 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16612 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16632 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16655 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16661 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16669 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16691 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16722 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16728 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16738 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16770 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16790 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16792 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16802 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16820 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16828 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16837 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16867 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16879 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16892 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16894 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16899 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16905 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16906 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16908 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16909 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16916 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16926 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16934 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16986 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17007 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17012 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17020 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17035 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17067 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17136 | 65 | — | 0230-area.js |
| syncAreaBox | 17202 | 8 | — | 0230-area.js |
| setAreaOpen | 17212 | 11 | — | 0230-area.js |
| revToggled | 17225 | 11 | — | 0230-area.js |
| revFailed | 17244 | 6 | — | 0230-area.js |
| revLit | 17250 | 1 | — | 0230-area.js |
| revTo3d | 17251 | 25 | — | 0230-area.js |
| revHint | 17278 | 13 | — | 0230-area.js |
| revReady | 17293 | 7 | — | 0230-area.js |
| buildShapes | 17304 | 27 | — | 0230-area.js |
| buildShapes2d | 17331 | 1 | — | 0230-area.js |
| drawShape2d | 17334 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17346 | 23 | — | 0230-area.js |
| areaG | 17369 | 1 | — | 0230-area.js |
| areaTyped | 17373 | 1 | — | 0230-area.js |
| areaPairChanged | 17374 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17446 | 16 | — | 0230-area.js |
| findCrossings | 17466 | 52 | — | 0230-area.js |
| crossingsOver | 17521 | 12 | — | 0230-area.js |
| placeDigits | 17536 | 1 | — | 0230-area.js |
| short | 17537 | 1 | — | 0230-area.js |
| splitRoots | 17539 | 8 | — | 0230-area.js |
| computeArea | 17550 | 12 | — | 0230-area.js |
| areaNotDrawn | 17563 | 10 | — | 0230-area.js |
| areaKey | 17574 | 4 | — | 0230-area.js |
| showAreaMode | 17578 | 7 | — | 0230-area.js |
| setAreaMode | 17585 | 11 | — | 0230-area.js |
| revealArea | 17597 | 9 | — | 0230-area.js |
| computeAreaOnly | 17607 | 95 | — | 0230-area.js |
| seriesY | 17704 | 11 | — | 0230-area.js |
| drawArea | 17715 | 88 | — | 0230-area.js |
| fmtK | 17804 | 5 | — | 0230-area.js |
| revState | 17810 | 4 | — | 0230-area.js |
| revUndoable | 17814 | 12 | — | 0230-area.js |
| revRestore | 17826 | 7 | — | 0230-area.js |
| revOpen | 17834 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17853 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17854 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17856 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17861 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17873 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17876 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17889 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17904 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17953 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17960 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17967 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17978 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18001 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18022 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18036 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18046 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18050 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18105 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18107 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18253 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18280 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18371 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18517 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18549 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18562 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18578 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18579 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18581 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18593 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18606 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18613 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18617 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18628 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18834 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18851 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19017 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19035 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19038 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19062 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19082 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19089 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19114 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19127 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19193 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19306 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19341 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19354 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19384 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19406 | 1 | — | 0260-volume.js |
| shapeTo3d | 19408 | 7 | — | 0260-volume.js |
| buildVolume3d | 19415 | 146 | — | 0260-volume.js |
| volumeAuto | 19563 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19575 | 7 | — | 0260-volume.js |
| drawSphere | 19584 | 26 | — | 0260-volume.js |
| clearVolume | 19611 | 8 | — | 0260-volume.js |
| setVolumeShade | 19621 | 15 | — | 0260-volume.js |
| solidNow | 19644 | 7 | — | 0260-volume.js |
| showSolidValues | 19651 | 17 | — | 0260-volume.js |
| solidRefresh | 19669 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19674 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19681 | 30 | — | 0260-volume.js |
| volumeSetup | 19712 | 10 | — | 0260-volume.js |
| realRegion | 19732 | 10 | — | 0260-volume.js |
| findRealRegion | 19742 | 58 | — | 0260-volume.js |
| signChanges | 19801 | 9 | — | 0260-volume.js |
| polar | 19810 | 1 | — | 0260-volume.js |
| regionExpr | 19813 | 6 | — | 0260-volume.js |
| regionNumeric | 19821 | 10 | — | 0260-volume.js |
| regionDigits | 19832 | 1 | — | 0260-volume.js |
| regionExact | 19838 | 1 | — | 0260-volume.js |
| regionIntegral | 19841 | 8 | — | 0260-volume.js |
| aboutValue | 19850 | 1 | — | 0260-volume.js |
| computeVolume | 19853 | 32 | — | 0260-volume.js |
| encOffer | 19888 | 9 | — | 0260-volume.js |
| computeSurface | 19899 | 71 | — | 0260-volume.js |
| encD | 19993 | 1 | — | 0260-volume.js |
| encGrid | 19995 | 5 | — | 0260-volume.js |
| encParts | 20001 | 22 | — | 0260-volume.js |
| encEdge | 20025 | 14 | — | 0260-volume.js |
| nearSimples | 20040 | 12 | — | 0260-volume.js |
| nearSimple | 20052 | 1 | — | 0260-volume.js |
| shiftSq | 20054 | 1 | — | 0260-volume.js |
| encValues | 20056 | 1 | — | 0260-volume.js |
| encRound | 20058 | 39 | — | 0260-volume.js |
| encRect | 20099 | 33 | — | 0260-volume.js |
| encSum | 20134 | 28 | — | 0260-volume.js |
| encNumeric | 20164 | 6 | — | 0260-volume.js |
| encText | 20171 | 12 | — | 0260-volume.js |
| encExpr | 20185 | 13 | — | 0260-volume.js |
| encIntegral | 20200 | 20 | — | 0260-volume.js |
| encRegion | 20223 | 34 | — | 0260-volume.js |
| computeEnclosed | 20258 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20348 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20349 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20362 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20374 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20395 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20397 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20497 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20570 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20587 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20587 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20589 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20597 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20612 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20620 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20626 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20661 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20671 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20683 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20767 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20773 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20782 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20861 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20863 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20872 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20897 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20928 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20994 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21014 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21027 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21038 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21039 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21045 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21103 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21104 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21104 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21105 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21106 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21107 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21108 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21145 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21159 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21160 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21166 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21190 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21199 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21234 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21241 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21244 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21251 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21269 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21276 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21304 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21310 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21311 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21501 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21514 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21564 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21572 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21588 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21622 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21640 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21641 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21648 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21654 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21666 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21671 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21686 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21705 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21726 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21776 | 10 | — | 0290-3d-plot-1.js |
| labText | 21787 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21790 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21791 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21802 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21817 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21822 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21841 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21856 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21885 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21887 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21889 | 1 | — | 0290-3d-plot-1.js |
| digits | 21891 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21901 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21905 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21912 | 29 | — | 0290-3d-plot-1.js |
| digText | 21942 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21951 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21953 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21955 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21959 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21971 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22051 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22060 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22076 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22083 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22258 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22285 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22314 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22335 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22347 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22360 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22373 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22431 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22434 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22463 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22541 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22572 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22613 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22658 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22665 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22671 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22680 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22685 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22691 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22692 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22693 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22697 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22698 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22699 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22707 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22759 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22783 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22840 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22870 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22903 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22927 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22934 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22993 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23000 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23211 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23230 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23273 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23276 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23277 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23279 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23283 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23289 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23404 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23453 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23473 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23608 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23621 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23678 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23799 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23964 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24007 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24208 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24229 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24231 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24242 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24261 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24292 | 1 | — | 0310-3d-plot-3.js |
| pp | 24294 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24297 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24304 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24314 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24321 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24359 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24399 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24407 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24414 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24444 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24446 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24453 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24470 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24484 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24559 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24674 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24744 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24773 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24826 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24851 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24910 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24922 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25174 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25178 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25967 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25980 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26001 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26032 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26252 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26253 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26255 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26264 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26265 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26269 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26277 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26278 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26284 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26295 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26296 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26309 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26342 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26356 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26376 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26398 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26421 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26441 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26458 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26463 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26469 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26483 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26484 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26509 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26535 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26549 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26574 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26584 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26594 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26621 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27168 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27174 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27178 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27179 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27180 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27186 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27205 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27263 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27267 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27273 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27281 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27294 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27508 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27565 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27568 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27571 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27572 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27573 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27599 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27606 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27618 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27627 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27647 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27670 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27676 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27680 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27699 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27737 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27781 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27815 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27817 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27818 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27824 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27826 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27838 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27851 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27863 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27874 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27893 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27906 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27928 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27935 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27947 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27952 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27997 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28025 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28040 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28088 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28336 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28361 | 14 | — | 0380-user-definitions.js |
| noteNames | 28376 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28395 | 8 | — | 0380-user-definitions.js |
| noArgument | 28404 | 1 | — | 0380-user-definitions.js |
| savedForm | 28406 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28411 | 30 | — | 0380-user-definitions.js |
| renameDef | 28445 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28456 | 5 | — | 0380-user-definitions.js |
| defsNow | 28512 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28518 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28534 | 1 | — | 0380-user-definitions.js |
| openDefs | 28535 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28690 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28698 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28717 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28752 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28763 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28764 | 5 | — | 0400-history-search-selection.js |
| againFor | 28772 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28779 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28786 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28796 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28800 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28848 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28860 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28881 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28893 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28906 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28919 | 1 | — | 0400-history-search-selection.js |
| selParts | 28923 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28932 | 46 | — | 0400-history-search-selection.js |
| selKey | 28983 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28984 | 26 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29011 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29040 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29048 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29077 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29084 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29098 | 15 | — | 0400-history-search-selection.js |
| putSum | 29114 | 37 | — | 0400-history-search-selection.js |
| selMore | 29151 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29189 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29194 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29206 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29207 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29223 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29232 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29270 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29284 | 7 | — | 0410-memory-keys.js |
| showMemory | 29291 | 12 | — | 0410-memory-keys.js |
| memOp | 29309 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29329 | 1 | — | 0410-memory-keys.js |
| memRecall | 29338 | 3 | — | 0410-memory-keys.js |
| memAdd | 29343 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29417 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29422 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29437 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29455 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29470 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29487 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29492 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29509 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29519 | 5 | — | 0420-what-is-new.js |
| CARDS | 29526 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29537 | 5 | — | 0420-what-is-new.js |
| closeNews | 29544 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29545 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29589 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29612 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29613 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29616 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29627 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29629 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29657 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29663 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29671 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29676 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29685 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29735 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29737 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29753 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29763 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29773 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29781 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29783 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29804 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29826 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29844 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29853 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29870 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29873 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29879 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29888 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29898 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29909 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29934 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29938 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29945 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29966 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29967 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29981 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29987 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29993 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30008 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30112 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30119 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30147 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30153 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30162 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30169 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30176 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30182 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30187 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30192 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30193 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30194 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30203 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30208 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30219 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30226 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30250 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30253 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30267 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30268 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30277 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30308 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30318 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30323 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30326 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30329 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30333 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30344 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30363 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30617 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30634 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30636 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30644 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30648 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30655 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30664 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30671 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30678 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30701 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30702 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30706 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30718 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30732 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30794 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30827 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30914 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30931 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30936 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30942 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30980 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30982 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30984 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30987 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30994 | 1 | — | 0440-everyday-calculations.js |
| grown | 30997 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31002 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31116 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31118 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31158 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31165 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31167 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31168 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31170 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31170 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31172 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31174 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31177 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31181 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31181 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31183 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31184 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31185 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31187 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31189 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31202 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31206 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31207 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31211 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31271 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31279 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31286 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31301 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31365 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31464 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31538 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31589 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31666 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31710 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31720 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31782 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31789 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31791 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31811 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31812 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31813 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31815 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31818 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31819 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31865 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31880 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31884 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31890 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31896 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31943 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31959 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31961 | 5 | — | 0460-statistics-1.js |
| statNum | 31967 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31982 | 5 | — | 0460-statistics-1.js |
| statVal | 31991 | 4 | — | 0460-statistics-1.js |
| statPlain | 32003 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32014 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32026 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32038 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32051 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32058 | 4 | — | 0460-statistics-1.js |
| statMedian | 32068 | 1 | — | 0460-statistics-1.js |
| statSum | 32072 | 5 | — | 0460-statistics-1.js |
| statDevs | 32079 | 4 | — | 0460-statistics-1.js |
| statOne | 32084 | 17 | — | 0460-statistics-1.js |
| allSame | 32104 | 1 | — | 0460-statistics-1.js |
| statLine | 32107 | 17 | — | 0460-statistics-1.js |
| statR2 | 32127 | 9 | — | 0460-statistics-1.js |
| statModels | 32137 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32262 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32276 | 1 | — | 0460-statistics-1.js |
| notePut | 32277 | 1 | — | 0460-statistics-1.js |
| noteSum | 32278 | 1 | — | 0460-statistics-1.js |
| cellPut | 32281 | 1 | — | 0460-statistics-1.js |
| cellSum | 32282 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32283 | 21 | — | 0460-statistics-1.js |
| slipKey | 32332 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32334 | 155 | — | 0460-statistics-1.js |
| importDecode | 32506 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32524 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32545 | 7 | — | 0460-statistics-1.js |
| importParse | 32553 | 33 | — | 0460-statistics-1.js |
| importFailText | 32586 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32600 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32615 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32691 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32715 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32721 | 2 | — | 0460-statistics-1.js |
| noteWord | 32725 | 1 | — | 0460-statistics-1.js |
| noteUses | 32727 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32741 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33454 | 9 | — | 0470-statistics-2.js |
| DISTS | 33464 | 7 | — | 0470-statistics-2.js |
| distCheck | 33473 | 7 | — | 0470-statistics-2.js |
| distPdf | 33481 | 14 | — | 0470-statistics-2.js |
| distMoments | 33516 | 7 | — | 0470-statistics-2.js |
| distRange | 33523 | 8 | — | 0470-statistics-2.js |
| distExpr | 33537 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33552 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33572 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33615 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33643 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33659 | 8 | — | 0470-statistics-2.js |
| tickNum | 33667 | 1 | — | 0470-statistics-2.js |
| binStep | 33671 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33682 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33684 | 1 | — | 0470-statistics-2.js |
| statsNow | 33690 | 1 | — | 0470-statistics-2.js |
| statsWith | 33697 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33709 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33732 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33746 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34502 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34508 | 5 | — | 0470-statistics-2.js |
| unitKind | 34526 | 1 | — | 0470-statistics-2.js |
| convUnits | 34529 | 1 | — | 0470-statistics-2.js |
| unitShort | 34531 | 1 | — | 0470-statistics-2.js |
| unitName | 34533 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34535 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34536 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34538 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34540 | 4 | — | 0470-statistics-2.js |
| plainText | 34550 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34552 | 6 | — | 0470-statistics-2.js |
| currencySign | 34559 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34566 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34572 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34574 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34577 | 1 | — | 0470-statistics-2.js |
| unitParts | 34579 | 13 | — | 0470-statistics-2.js |
| unitWords | 34593 | 1 | — | 0470-statistics-2.js |
| unitFind | 34595 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34617 | 33 | — | 0470-statistics-2.js |
| openConverter | 34652 | 5 | — | 0470-statistics-2.js |
| convertPane | 34664 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34671 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35135 | 7 | — | 0480-tools-1.js |
| toolTexts | 35147 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35160 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35169 | 4 | — | 0480-tools-1.js |
| toolMoment | 35178 | 1 | — | 0480-tools-1.js |
| toolCopy | 35179 | 1 | — | 0480-tools-1.js |
| toolKeep | 35180 | 1 | — | 0480-tools-1.js |
| toolMemo | 35182 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35183 | 1 | — | 0480-tools-1.js |
| itApi | 35184 | 8 | — | 0480-tools-1.js |
| loadCAD | 35193 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35199 | 4 | — | 0480-tools-1.js |
| cadApi | 35203 | 12 | — | 0480-tools-1.js |
| openCAD | 35215 | 4 | — | 0480-tools-1.js |
| pickCad | 35221 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35246 | 8 | — | 0480-tools-1.js |
| cadArrived | 35254 | 26 | — | 0480-tools-1.js |
| loadAR | 35281 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35284 | 4 | — | 0480-tools-1.js |
| arApi | 35290 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35297 | 3 | — | 0480-tools-1.js |
| loadTech | 35303 | 4 | — | 0480-tools-1.js |
| jsonOf | 35307 | 1 | — | 0480-tools-1.js |
| techApi | 35308 | 23 | — | 0480-tools-1.js |
| openTech | 35331 | 3 | — | 0480-tools-1.js |
| openToolLine | 35335 | 1 | — | 0480-tools-1.js |
| itKindOf | 35340 | 17 | — | 0480-tools-1.js |
| itWork | 35357 | 4 | — | 0480-tools-1.js |
| itPreview | 35362 | 8 | — | 0480-tools-1.js |
| itCommit | 35371 | 13 | — | 0480-tools-1.js |
| updateItBand | 35387 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35403 | 3 | — | 0480-tools-1.js |
| useTool | 35406 | 12 | — | 0480-tools-1.js |
| toolRow | 35418 | 5 | — | 0480-tools-1.js |
| openTools | 35424 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35494 | 2 | — | 0480-tools-1.js |
| PV | 35497 | 23 | — | 0480-tools-1.js |
| PHYS | 35522 | 146 | — | 0480-tools-1.js |
| typedSig | 35670 | 8 | — | 0480-tools-1.js |
| sigRound | 35682 | 17 | — | 0480-tools-1.js |
| unitShow | 35700 | 1 | — | 0480-tools-1.js |
| supNum | 35701 | 1 | — | 0480-tools-1.js |
| unitDim | 35704 | 8 | — | 0480-tools-1.js |
| closedExpr | 35715 | 1 | — | 0480-tools-1.js |
| physValue | 35716 | 16 | — | 0480-tools-1.js |
| physParse | 35733 | 6 | — | 0480-tools-1.js |
| physAsk | 35752 | 1 | — | 0480-tools-1.js |
| physGate | 35754 | 25 | — | 0480-tools-1.js |
| physSolve | 35779 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35831 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36028 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36029 | 1 | — | 0480-tools-1.js |
| prRng | 36032 | 5 | — | 0480-tools-1.js |
| prGcd | 36037 | 1 | — | 0480-tools-1.js |
| prQ | 36038 | 1 | — | 0480-tools-1.js |
| prQtext | 36039 | 1 | — | 0480-tools-1.js |
| prPoly | 36042 | 9 | — | 0480-tools-1.js |
| prMake | 36052 | 75 | — | 0480-tools-1.js |
| prSteps | 36128 | 1 | — | 0480-tools-1.js |
| prAsk | 36129 | 6 | — | 0480-tools-1.js |
| prAnswer | 36136 | 8 | — | 0480-tools-1.js |
| prParts | 36145 | 7 | — | 0480-tools-1.js |
| prJudge | 36153 | 23 | — | 0480-tools-1.js |
| prHint | 36177 | 11 | — | 0480-tools-1.js |
| prRedo | 36188 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36189 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36190 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36194 | 2 | — | 0480-tools-1.js |
| prIsIT | 36196 | 1 | — | 0480-tools-1.js |
| prSub | 36197 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36198 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36199 | 76 | — | 0480-tools-1.js |
| prAskIT | 36275 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36301 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36313 | 18 | — | 0480-tools-1.js |
| prHintIT | 36332 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36360 | 32 | — | 0480-tools-1.js |
| itGoName | 36508 | 6 | — | 0490-tools-2.js |
| itGo | 36514 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36519 | 23 | — | 0490-tools-2.js |
| openITIndex | 36542 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36556 | 13 | — | 0490-tools-2.js |
| prPrint | 36569 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36579 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36689 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36773 | 1 | — | 0490-tools-2.js |
| cardOf | 36782 | 1 | — | 0490-tools-2.js |
| levelName | 36783 | 1 | — | 0490-tools-2.js |
| openLearn | 36784 | 31 | — | 0490-tools-2.js |
| cardGraph | 36816 | 37 | — | 0490-tools-2.js |
| cardExample | 36857 | 18 | — | 0490-tools-2.js |
| cardSection | 36875 | 1 | — | 0490-tools-2.js |
| symLearned | 36892 | 1 | — | 0490-tools-2.js |
| symDictInto | 36893 | 25 | — | 0490-tools-2.js |
| symExample | 36922 | 7 | — | 0490-tools-2.js |
| symSlider | 36930 | 28 | — | 0490-tools-2.js |
| openSymCard | 36959 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36986 | 33 | — | 0490-tools-2.js |
| openCard | 37020 | 35 | — | 0490-tools-2.js |
| autoArgs | 37056 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37057 | 27 | — | 0490-tools-2.js |
| keyWhere | 37088 | 8 | — | 0490-tools-2.js |
| howShown | 37096 | 1 | — | 0490-tools-2.js |
| howGo | 37097 | 1 | — | 0490-tools-2.js |
| howRow | 37098 | 9 | — | 0490-tools-2.js |
| cardForLine | 37108 | 24 | — | 0490-tools-2.js |
| cardKeys | 37133 | 1 | — | 0490-tools-2.js |
| cardHow | 37138 | 7 | — | 0490-tools-2.js |
| lsE | 37146 | 1 | — | 0490-tools-2.js |
| lsS | 37147 | 1 | — | 0490-tools-2.js |
| ownText | 37149 | 1 | — | 0490-tools-2.js |
| lessonFill | 37160 | 10 | — | 0490-tools-2.js |
| prHow | 37172 | 1 | — | 0490-tools-2.js |
| unitSheet | 37175 | 10 | — | 0490-tools-2.js |
| newestLine | 37188 | 1 | — | 0490-tools-2.js |
| openToolId | 37189 | 1 | — | 0490-tools-2.js |
| open3dTry | 37191 | 7 | — | 0490-tools-2.js |
| needLine | 37198 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37199 | 36 | — | 0490-tools-2.js |
| openAppCard | 37235 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37254 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37259 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37267 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37277 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37311 | 8 | — | 0500-lists.js |
| openLists | 37319 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37343 | 2 | — | 0510-result-actions.js |
| copyActs | 37345 | 1 | — | 0510-result-actions.js |
| valueSheet | 37346 | 6 | — | 0510-result-actions.js |
| resultSheet | 37360 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37373 | 7 | — | 0510-result-actions.js |
| keepResult | 37388 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37398 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37579 | 24 | — | 0520-settings.js |
| openSettings | 37603 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37812 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37854 | 1 | — | 0520-settings.js |
| updateChips | 37855 | 12 | — | 0520-settings.js |
| fitBar | 37875 | 6 | — | 0520-settings.js |
| fitEntry | 37900 | 33 | — | 0520-settings.js |
| fieldInSight | 37935 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37945 | 10 | — | 0520-settings.js |
| precisionOther | 37956 | 6 | — | 0520-settings.js |
| cycle | 37962 | 7 | — | 0520-settings.js |
| quickNow | 37973 | 1 | — | 0520-settings.js |
| quickSheet | 37974 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37996 | 6 | — | 0520-settings.js |
| saveSettings | 38007 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38025 | 5 | — | 0530-about.js |
| shareApp | 38031 | 6 | — | 0530-about.js |
| sendFeedback | 38039 | 9 | — | 0530-about.js |
| openAbout | 38048 | 53 | — | 0530-about.js |
| loadLicenses | 38102 | 10 | — | 0530-about.js |
| openLicenses | 38112 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38141 | 1 | — | 0540-pro.js |
| proPrompt | 38147 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38184 | 5 | — | 0540-pro.js |
| openTerms | 38192 | 1 | — | 0540-pro.js |
| cautionLine | 38198 | 4 | — | 0540-pro.js |
| joinSentences | 38203 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38208 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38220 | 1 | — | 0540-pro.js |
| PRO_LINE | 38222 | 24 | — | 0540-pro.js |
| PRO_INFO | 38247 | 32 | — | 0540-pro.js |
| proFeatures | 38283 | 7 | — | 0540-pro.js |
| proIco | 38313 | 6 | — | 0540-pro.js |
| freeFeatures | 38320 | 6 | — | 0540-pro.js |
| openPro | 38326 | 7 | — | 0540-pro.js |
| proStrip | 38337 | 18 | — | 0540-pro.js |
| fillPro | 38355 | 78 | — | 0540-pro.js |
| buyPro | 38433 | 4 | — | 0540-pro.js |
| restorePro | 38437 | 5 | — | 0540-pro.js |
| proChanged | 38443 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38459 | 30 | — | 0550-export.js |
| plainNumber | 38494 | 4 | — | 0550-export.js |
| clearHistImport | 38506 | 4 | histImport | 0550-export.js |
| importHistory | 38510 | 6 | histImport | 0550-export.js |
| csvContext | 38531 | 6 | — | 0550-export.js |
| readContext | 38537 | 13 | — | 0550-export.js |
| mapSnapshot | 38550 | 1 | — | 0550-export.js |
| fitFormOk | 38555 | 1 | — | 0550-export.js |
| histArith | 38556 | 1 | — | 0550-export.js |
| histValueOk | 38557 | 1 | — | 0550-export.js |
| saysExact | 38560 | 1 | — | 0550-export.js |
| keptValueOk | 38561 | 1 | — | 0550-export.js |
| histDec | 38569 | 1 | — | 0550-export.js |
| histValueCell | 38588 | 1 | — | 0550-export.js |
| histSolFits | 38591 | 9 | — | 0550-export.js |
| histValueFits | 38603 | 21 | — | 0550-export.js |
| histToolFromFile | 38628 | 15 | — | 0550-export.js |
| exprForm | 38647 | 1 | — | 0550-export.js |
| histKeyExpr | 38648 | 1 | — | 0550-export.js |
| histFromComma | 38650 | 7 | — | 0550-export.js |
| histFromFile | 38661 | 6 | — | 0550-export.js |
| histExprFromFile | 38670 | 4 | — | 0550-export.js |
| histMinute | 38676 | 1 | — | 0550-export.js |
| histFileSame | 38689 | 23 | — | 0550-export.js |
| histAnswerKey | 38715 | 6 | — | 0550-export.js |
| histSameLine | 38724 | 2 | — | 0550-export.js |
| renumberRead | 38730 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38745 | 6 | — | 0550-export.js |
| parseHistoryFile | 38752 | 102 | — | 0550-export.js |
| histCsvKey | 38880 | 1 | — | 0550-export.js |
| readHistoryFile | 38889 | 85 | histPinned | 0550-export.js |
| historyFileText | 38978 | 1 | — | 0550-export.js |
| exportHistory | 38981 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39005 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39010 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39018 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39028 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39034 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39043 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39061 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39091 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39114 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39126 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39137 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39178 | 7 | — | 0570-back-pause.js |
| resetKeys | 39189 | 5 | — | 0570-back-pause.js |
| resetSheet | 39194 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39219 | 12 | — | 0570-back-pause.js |
| undoReady | 39233 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39237 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39239 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39242 | 7 | — | 0570-back-pause.js |
| resetAll | 39249 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39279 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39288 | 23 | — | 0570-back-pause.js |
| defsOf | 39311 | 1 | — | 0570-back-pause.js |
| namesGone | 39313 | 10 | — | 0570-back-pause.js |
| putBackLater | 39326 | 7 | — | 0570-back-pause.js |
| lostSheet | 39335 | 10 | — | 0570-back-pause.js |
| resetUndo | 39345 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39406 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39415 | 4 | — | 0570-back-pause.js |
| plainObj | 39419 | 1 | — | 0570-back-pause.js |
| keptInner | 39421 | 1 | — | 0570-back-pause.js |
| nameOk | 39423 | 1 | — | 0570-back-pause.js |
| textOk | 39424 | 1 | — | 0570-back-pause.js |
| defVarOk | 39425 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39426 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39429 | 2 | — | 0570-back-pause.js |
| backupValue | 39432 | 57 | — | 0570-back-pause.js |
| backupCheck | 39492 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39541 | 4 | — | 0570-back-pause.js |
| utf8Size | 39566 | 10 | — | 0570-back-pause.js |
| megabytes | 39576 | 1 | — | 0570-back-pause.js |
| groupedInt | 39577 | 1 | — | 0570-back-pause.js |
| backupOver | 39579 | 35 | — | 0570-back-pause.js |
| backupData | 39615 | 24 | — | 0570-back-pause.js |
| backupExport | 39639 | 31 | — | 0570-back-pause.js |
| backupSaved | 39671 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39685 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39703 | 13 | — | 0570-back-pause.js |
| backupArrived | 39717 | 7 | — | 0570-back-pause.js |
| backupSheet | 39725 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39755 | 1 | — | 0570-back-pause.js |
| defineEach | 39757 | 13 | — | 0570-back-pause.js |
| backupApply | 39770 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39821 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39822 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39855 | 3 | — | 0580-boot.js |
| activeSkin | 39858 | 1 | — | 0580-boot.js |
| skinFace | 39860 | 6 | — | 0580-boot.js |
| openSettingAt | 39867 | 8 | — | 0580-boot.js |
| openThemes | 39876 | 5 | — | 0580-boot.js |
| closeSkinTip | 39886 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39887 | 21 | skinTip | 0580-boot.js |
| tellBars | 39911 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39921 | 7 | — | 0580-boot.js |
| addKeyHint | 39929 | 4 | — | 0580-boot.js |
| syncKeyHints | 39933 | 6 | — | 0580-boot.js |
| fitKeyHints | 39941 | 13 | — | 0580-boot.js |
| applyTheme | 39955 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39986 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40011 | 18 | — | 0580-boot.js |
| chooseLanguage | 40032 | 5 | — | 0580-boot.js |
| langAutoLabel | 40038 | 5 | — | 0580-boot.js |
| langAutoNote | 40043 | 1 | — | 0580-boot.js |
| setLanguage | 40044 | 27 | — | 0580-boot.js |
| laterScript | 40100 | 23 | — | 0580-boot.js |
| holdTaps | 40125 | 18 | — | 0580-boot.js |
| readKatex | 40144 | 19 | — | 0580-boot.js |
| wordsMoved | 40167 | 7 | — | 0580-boot.js |
| afterStart | 40174 | 1 | — | 0580-boot.js |
| boot | 40175 | 38 | — | 0580-boot.js |
| startEngine | 40215 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40217 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40264 | 7 | — | 0580-boot.js |
