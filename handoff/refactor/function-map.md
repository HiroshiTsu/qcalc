# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,545、ページの関数の一番上の関数 1,861、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25349 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33979 | 756 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32974 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26792 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6038 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34908 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30551 | 258 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25093 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28259 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15360 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27465 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37846 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18798 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24178 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10049 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21482 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 36068 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23171 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22254 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 19021 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12688 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23970 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32567 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28706 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19585 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35759 | 146 | tools | 0480-tools-1.js |
| revShells | 18277 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18541 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5336 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16089 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12859 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2963 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1975 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1796 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11878 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1982 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2496 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28887 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9166 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 29030 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32846 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1979 | 65 | 2 | keepLine, releaseKept |
| histSel | 1956 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1984 | 8 | 2 | liveCell, liveCellOff |
| page | 2260 | 8 | 2 | setPage, settingsChanged |
| sugData | 14068 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1958 | 5 | 2 | memAdd, memOp |
| backupTip | 40064 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1956 | 4 | 2 | closeNews, showNews |
| fromBand | 1985 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5960 | 4 | 2 | commit, commitWork |
| stopping | 5960 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40129 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1984 | 2 | 2 | liveCell, liveCellOff |
| refitT | 984 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1070 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3777 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5960 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13375 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14068 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38747 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39369 | 1 | 2 | fileSaved, saveText |
| S | 1033 | 80 | 1 | openSettings |
| NF | 1102 | 46 | 1 | applyNumFmt |
| commaMode | 1102 | 32 | 1 | applyNumFmt |
| engineReady | 3777 | 13 | 1 | tryEngine |
| ansNos | 1814 | 10 | 1 | setAnsNos |
| PRO | 1354 | 6 | 1 | proChanged |
| dualKeys | 2496 | 6 | 1 | applyDualKeys |
| rpnKeys | 2449 | 5 | 1 | buildKeypad |
| digitsSeen | 29960 | 4 | 1 | digitsMark |
| histQuery | 1956 | 3 | 1 | closeHistSearch |
| liveRes | 1983 | 3 | 1 | showPreview |
| histReveal | 1988 | 3 | 1 | revealHistLine |
| histTouching | 1998 | 3 | 1 | histTouchEnd |
| pinch | 2109 | 3 | 1 | bindPinch |
| engineName | 38259 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2610 | 2 | 1 | progBand |
| rpnEl | 2810 | 2 | 1 | rpnPaint |
| previewTimer | 3777 | 2 | 1 | exprChanged |
| busyTimer | 5960 | 2 | 1 | commitWork |
| flashTimer | 6331 | 2 | 1 | flashRecorded |
| iRad | 16504 | 2 | 1 | computeCurveSolid |
| engineError | 38259 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 984 | 1 | 1 | applyTextSize |
| tapRef | 1982 | 1 | 1 | insertResult |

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
| textMax | 962 | 1 | — | 0040-settings.js |
| clampText | 963 | 1 | — | 0040-settings.js |
| textFactor | 964 | 1 | — | 0040-settings.js |
| textScale | 965 | 1 | — | 0040-settings.js |
| histScale | 966 | 1 | — | 0040-settings.js |
| wrapMode | 974 | 1 | — | 0040-settings.js |
| wrapChars | 975 | 1 | — | 0040-settings.js |
| applyWrap | 976 | 5 | — | 0040-settings.js |
| applyTextSize | 985 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 1001 | 5 | refitT | 0040-settings.js |
| setTextFactor | 1008 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1084 | 4 | — | 0050-number-format.js |
| localeFormat | 1091 | 11 | — | 0050-number-format.js |
| groupLike | 1109 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1124 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1166 | 14 | — | 0050-number-format.js |
| isDigit | 1180 | 1 | — | 0050-number-format.js |
| dotInComma | 1182 | 1 | — | 0050-number-format.js |
| ungroupDots | 1188 | 5 | — | 0050-number-format.js |
| unApart | 1196 | 1 | — | 0050-number-format.js |
| toInternal | 1197 | 12 | — | 0050-number-format.js |
| basedPoint | 1210 | 1 | — | 0050-number-format.js |
| toDisplay | 1215 | 1 | — | 0050-number-format.js |
| answerDisplay | 1217 | 1 | — | 0050-number-format.js |
| withSigns | 1218 | 7 | — | 0050-number-format.js |
| displayed | 1225 | 8 | — | 0050-number-format.js |
| mathSource | 1250 | 13 | — | 0050-number-format.js |
| commaMath | 1264 | 17 | — | 0050-number-format.js |
| decSign | 1282 | 1 | — | 0050-number-format.js |
| digitSpaces | 1285 | 1 | — | 0050-number-format.js |
| barsProblem | 1289 | 5 | — | 0050-number-format.js |
| givenExpr | 1296 | 4 | — | 0050-number-format.js |
| formatProblem | 1301 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1355 | 8 | — | 0060-pro.js |
| proOffered | 1363 | 1 | — | 0060-pro.js |
| hasPro | 1364 | 1 | — | 0060-pro.js |
| proGate | 1435 | 6 | — | 0060-pro.js |
| maxPrecision | 1441 | 1 | — | 0060-pro.js |
| try3dLeft | 1451 | 4 | — | 0060-pro.js |
| can3d | 1455 | 1 | — | 0060-pro.js |
| may3d | 1457 | 1 | — | 0060-pro.js |
| open3dOk | 1459 | 6 | — | 0060-pro.js |
| startTry3d | 1465 | 6 | — | 0060-pro.js |
| endTry3d | 1472 | 7 | — | 0060-pro.js |
| showTry3d | 1479 | 1 | — | 0060-pro.js |
| trycadLeft | 1484 | 1 | — | 0060-pro.js |
| trycadMark | 1488 | 1 | — | 0060-pro.js |
| trycadWasOn | 1489 | 1 | — | 0060-pro.js |
| cadOk | 1490 | 12 | — | 0060-pro.js |
| endTrycad | 1502 | 6 | — | 0060-pro.js |
| left3d | 1510 | 6 | — | 0060-pro.js |
| reviewApi | 1540 | 4 | — | 0060-pro.js |
| reviewRec | 1544 | 1 | — | 0060-pro.js |
| installTime | 1552 | 6 | — | 0060-pro.js |
| reviewWhy | 1559 | 22 | — | 0060-pro.js |
| reviewMoment | 1582 | 6 | — | 0060-pro.js |
| askReview | 1588 | 6 | — | 0060-pro.js |
| reviewNote | 1594 | 1 | — | 0060-pro.js |
| noteUse | 1600 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1605 | 9 | — | 0060-pro.js |
| reviewDone | 1615 | 7 | — | 0060-pro.js |
| decimalsOnly | 1629 | 1 | — | 0060-pro.js |
| withFraction | 1631 | 1 | — | 0060-pro.js |
| optsFor | 1632 | 4 | — | 0060-pro.js |
| addNotes | 1639 | 4 | — | 0060-pro.js |
| exactBeside | 1646 | 4 | — | 0060-pro.js |
| plainerForms | 1650 | 19 | — | 0060-pro.js |
| engineOpts | 1669 | 7 | — | 0060-pro.js |
| timeLimit | 1701 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1719 | 14 | — | 0070-history.js |
| histLineCheck | 1761 | 16 | — | 0070-history.js |
| validAnsNo | 1777 | 1 | — | 0070-history.js |
| histNoOf | 1795 | 1 | — | 0070-history.js |
| numberLines | 1798 | 6 | histNo | 0070-history.js |
| ansSkip | 1813 | 1 | — | 0070-history.js |
| setAnsNos | 1822 | 4 | ansNos | 0070-history.js |
| ansOf | 1828 | 13 | — | 0070-history.js |
| ansFollowHistory | 1843 | 9 | — | 0070-history.js |
| ansOfNow | 1853 | 7 | — | 0070-history.js |
| keepAsAns | 1862 | 15 | — | 0070-history.js |
| ansAgain | 1877 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1900 | 6 | — | 0070-history.js |
| ansNowAt | 1907 | 6 | — | 0070-history.js |
| toAsk | 1928 | 1 | — | 0070-history.js |
| askUses | 1929 | 16 | — | 0070-history.js |
| saveHistoryNow | 1946 | 1 | — | 0070-history.js |
| trimHistory | 1949 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 2008 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 2014 | 1 | — | 0080-elements-1.js |
| histUser | 2015 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2016 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2042 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2083 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2089 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2110 | 1 | — | 0080-elements-1.js |
| pinchApply | 2113 | 9 | — | 0080-elements-1.js |
| freezeLong | 2126 | 9 | — | 0080-elements-1.js |
| thawLong | 2135 | 1 | — | 0080-elements-1.js |
| bindPinch | 2136 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2246 | 1 | — | 0080-elements-1.js |
| backToDigits | 2285 | 1 | — | 0080-elements-1.js |
| makeKey | 2286 | 50 | — | 0080-elements-1.js |
| bindPress | 2339 | 25 | — | 0080-elements-1.js |
| openVarPop | 2367 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2380 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2386 | 1 | — | 0080-elements-1.js |
| symPage | 2390 | 23 | — | 0080-elements-1.js |
| symFindKey | 2415 | 1 | — | 0080-elements-1.js |
| openSymFind | 2416 | 14 | — | 0080-elements-1.js |
| symFields | 2432 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2450 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2498 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2521 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2522 | 12 | — | 0080-elements-1.js |
| setPage | 2534 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2547 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2560 | 9 | — | 0080-elements-1.js |
| progOn | 2580 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2581 | 4 | — | 0080-elements-1.js |
| progType | 2586 | 7 | — | 0080-elements-1.js |
| progInt | 2594 | 5 | — | 0080-elements-1.js |
| progParts | 2599 | 11 | — | 0080-elements-1.js |
| progBand | 2611 | 10 | progEl | 0080-elements-1.js |
| progSave | 2621 | 1 | — | 0080-elements-1.js |
| rpnClean | 2637 | 10 | — | 0080-elements-1.js |
| rpnItem | 2648 | 8 | — | 0080-elements-1.js |
| rpnLine | 2657 | 1 | — | 0080-elements-1.js |
| rpnFill | 2659 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2666 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2673 | 1 | — | 0080-elements-1.js |
| rpnSave | 2675 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2676 | 1 | — | 0080-elements-1.js |
| rpnKey | 2680 | 7 | — | 0080-elements-1.js |
| rpnArg | 2690 | 14 | — | 0080-elements-1.js |
| rpnWork | 2707 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2717 | 1 | — | 0080-elements-1.js |
| rpnTake | 2718 | 16 | — | 0080-elements-1.js |
| rpnOp | 2734 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2759 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2770 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2781 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2787 | 7 | — | 0080-elements-1.js |
| rpnShown | 2798 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2811 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2840 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2843 | 6 | — | 0080-elements-1.js |
| progRefresh | 2850 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2855 | 37 | — | 0080-elements-1.js |
| stepArrow | 2895 | 1 | — | 0080-elements-1.js |
| offersWords | 2907 | 6 | — | 0080-elements-1.js |
| setExpr | 2955 | 5 | — | 0080-elements-1.js |
| nfOpts | 2964 | 1 | — | 0080-elements-1.js |
| tgt | 2968 | 1 | — | 0080-elements-1.js |
| boxed | 2968 | 1 | — | 0080-elements-1.js |
| targetChanged | 2971 | 1 | — | 0080-elements-1.js |
| boxSelected | 2973 | 1 | — | 0080-elements-1.js |
| stepOver | 2975 | 1 | — | 0080-elements-1.js |
| insert | 2976 | 43 | — | 0080-elements-1.js |
| naturalNow | 3023 | 1 | — | 0080-elements-1.js |
| naturalKey | 3025 | 17 | — | 0080-elements-1.js |
| naturalMove | 3044 | 11 | — | 0080-elements-1.js |
| mlOn | 3063 | 1 | — | 0080-elements-1.js |
| mlSetup | 3073 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3104 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3106 | 1 | — | 0080-elements-1.js |
| mlFromField | 3110 | 23 | — | 0080-elements-1.js |
| mlPlain | 3133 | 5 | — | 0080-elements-1.js |
| mlChanged | 3140 | 9 | — | 0080-elements-1.js |
| mlText | 3149 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3150 | 2 | — | 0080-elements-1.js |
| mlWords | 3153 | 5 | — | 0080-elements-1.js |
| mlInsert | 3159 | 15 | — | 0080-elements-1.js |
| mlAction | 3175 | 8 | — | 0080-elements-1.js |
| action | 3183 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3274 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3388 | 14 | — | 0080-elements-1.js |
| autosize | 3402 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3425 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3432 | 15 | — | 0080-elements-1.js |
| revealX | 3447 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3470 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3509 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3510 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3546 | 1 | — | 0086-key-modes.js |
| kmParen | 3548 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3554 | 5 | — | 0086-key-modes.js |
| kmBuild | 3559 | 12 | — | 0086-key-modes.js |
| firstModes | 3580 | 5 | — | 0086-key-modes.js |
| kmTitle | 3593 | 1 | — | 0086-key-modes.js |
| kmChoose | 3594 | 5 | — | 0086-key-modes.js |
| kmSet | 3599 | 5 | — | 0086-key-modes.js |
| kmSync | 3605 | 24 | — | 0086-key-modes.js |
| kmLeave | 3630 | 1 | — | 0086-key-modes.js |
| focusExpr | 3631 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3645 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3665 | 9 | — | 0090-elements-2.js |
| givenRead | 3681 | 61 | — | 0090-elements-2.js |
| stopped | 3743 | 1 | — | 0090-elements-2.js |
| partOnly | 3745 | 14 | — | 0090-elements-2.js |
| leftOver | 3760 | 4 | — | 0090-elements-2.js |
| normalizeField | 3767 | 7 | — | 0090-elements-2.js |
| draftNow | 3779 | 1 | — | 0090-elements-2.js |
| syncTyping | 3820 | 1 | — | 0090-elements-2.js |
| widthsNow | 3825 | 1 | — | 0090-elements-2.js |
| exprChanged | 3828 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3852 | 1 | — | 0090-elements-2.js |
| asRead | 3853 | 1 | — | 0090-elements-2.js |
| treeProblem | 3876 | 30 | — | 0090-elements-2.js |
| isOpen | 3907 | 1 | — | 0090-elements-2.js |
| updateMathView | 3911 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3945 | 9 | — | 0090-elements-2.js |
| mathMarks | 3957 | 9 | — | 0090-elements-2.js |
| naturalSource | 3972 | 8 | — | 0090-elements-2.js |
| revealAt | 3980 | 10 | — | 0090-elements-2.js |
| revealIn | 3991 | 5 | — | 0090-elements-2.js |
| inputNotes | 4042 | 72 | — | 0090-elements-2.js |
| withNotes | 4116 | 10 | — | 0090-elements-2.js |
| previewFor | 4128 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4153 | 9 | — | 0090-elements-2.js |
| previewRefs | 4165 | 9 | — | 0090-elements-2.js |
| stopPreview | 4176 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4177 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4216 | 17 | — | 0090-elements-2.js |
| resultOf | 4235 | 1 | — | 0090-elements-2.js |
| shownText | 4236 | 6 | — | 0090-elements-2.js |
| displayResult | 4242 | 7 | — | 0090-elements-2.js |
| typedAgain | 4253 | 5 | — | 0090-elements-2.js |
| copyResultText | 4258 | 5 | — | 0090-elements-2.js |
| latexOf | 4266 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4300 | 20 | — | 0090-elements-2.js |
| ungroupText | 4322 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4328 | 4 | — | 0090-elements-2.js |
| resultText | 4332 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4343 | 40 | — | 0090-elements-2.js |
| supText | 4396 | 1 | — | 0090-elements-2.js |
| topApprox | 4398 | 13 | — | 0090-elements-2.js |
| answerWords | 4414 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4422 | 1 | — | 0090-elements-2.js |
| solved | 4423 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4426 | 1 | — | 0090-elements-2.js |
| resultLines | 4436 | 7 | — | 0090-elements-2.js |
| hasUnits | 4444 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4452 | 7 | — | 0090-elements-2.js |
| numberNodes | 4462 | 41 | — | 0090-elements-2.js |
| plainInto | 4504 | 14 | — | 0090-elements-2.js |
| groupText | 4524 | 14 | — | 0090-elements-2.js |
| mathWords | 4542 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4606 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4637 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4674 | 13 | — | 0090-elements-2.js |
| showResult | 4688 | 9 | — | 0090-elements-2.js |
| nearFit | 4697 | 12 | — | 0090-elements-2.js |
| showOnly | 4709 | 20 | — | 0090-elements-2.js |
| showReply | 4729 | 1 | — | 0090-elements-2.js |
| fitLines | 4732 | 37 | — | 0090-elements-2.js |
| isMathWord | 4772 | 1 | — | 0090-elements-2.js |
| mathResult | 4775 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4990 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4991 | 6 | — | 0090-elements-2.js |
| argName | 5077 | 8 | — | 0090-elements-2.js |
| argNames | 5085 | 1 | — | 0090-elements-2.js |
| kindText | 5086 | 7 | — | 0090-elements-2.js |
| lineMessage | 5096 | 1 | — | 0090-elements-2.js |
| localMessage | 5097 | 1 | — | 0090-elements-2.js |
| engineMessage | 5098 | 16 | — | 0090-elements-2.js |
| sayable | 5122 | 1 | — | 0090-elements-2.js |
| POLE | 5123 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5124 | 1 | — | 0090-elements-2.js |
| typedCall | 5126 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5130 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5141 | 1 | — | 0100-giac-1.js |
| casKind | 5145 | 4 | — | 0100-giac-1.js |
| lateReply | 5149 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5151 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5164 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5165 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5175 | 7 | — | 0100-giac-1.js |
| casHint | 5183 | 13 | — | 0100-giac-1.js |
| casLoad | 5199 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5203 | 9 | — | 0100-giac-1.js |
| casFailText | 5214 | 1 | — | 0100-giac-1.js |
| casPlain | 5221 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5222 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5227 | 6 | — | 0100-giac-1.js |
| casChecks | 5236 | 1 | — | 0100-giac-1.js |
| casSame | 5237 | 1 | — | 0100-giac-1.js |
| casClose | 5237 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5238 | 1 | — | 0100-giac-1.js |
| casCheck | 5238 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5245 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5275 | 21 | — | 0100-giac-1.js |
| casAngled | 5301 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5307 | 16 | — | 0100-giac-1.js |
| casSigned | 5326 | 9 | — | 0100-giac-1.js |
| casTry | 5336 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5484 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5507 | 65 | — | 0100-giac-1.js |
| whyNone | 5573 | 6 | — | 0100-giac-1.js |
| topArgs | 5580 | 10 | — | 0100-giac-1.js |
| orderNote | 5592 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5595 | 1 | — | 0100-giac-1.js |
| engineForm | 5596 | 1 | — | 0100-giac-1.js |
| exactAgain | 5607 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5618 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5656 | 15 | — | 0100-giac-1.js |
| quantityName | 5671 | 1 | — | 0100-giac-1.js |
| dimText | 5673 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5685 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5695 | 11 | — | 0100-giac-1.js |
| targetOf | 5707 | 19 | — | 0100-giac-1.js |
| dimSum | 5727 | 1 | — | 0100-giac-1.js |
| powersOf | 5728 | 1 | — | 0100-giac-1.js |
| sourceOf | 5730 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5749 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5750 | 1 | — | 0100-giac-1.js |
| otherKind | 5751 | 1 | — | 0100-giac-1.js |
| nearKind | 5754 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5812 | 25 | — | 0100-giac-1.js |
| showPreview | 5845 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5855 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5856 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5857 | 39 | — | 0100-giac-1.js |
| inchHint | 5899 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5913 | 1 | — | 0100-giac-1.js |
| symbolNote | 5916 | 21 | — | 0100-giac-1.js |
| inNote | 5938 | 4 | — | 0100-giac-1.js |
| inchNote | 5942 | 10 | — | 0100-giac-1.js |
| cutMessage | 5953 | 6 | — | 0100-giac-1.js |
| STARTING | 5960 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5975 | 1 | — | 0100-giac-1.js |
| fieldStep | 5976 | 1 | — | 0100-giac-1.js |
| later | 5977 | 1 | — | 0100-giac-1.js |
| waits | 5978 | 1 | — | 0100-giac-1.js |
| commit | 5999 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6018 | 5 | — | 0100-giac-1.js |
| unanswered | 6025 | 7 | — | 0100-giac-1.js |
| exactCame | 6035 | 3 | — | 0100-giac-1.js |
| commitWork | 6038 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6323 | 1 | — | 0100-giac-1.js |
| keptStale | 6324 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6328 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6332 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6343 | 11 | — | 0100-giac-1.js |
| keepLine | 6354 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6395 | 20 | — | 0100-giac-1.js |
| releaseKept | 6417 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6450 | 1 | — | 0100-giac-1.js |
| keptCut | 6457 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6508 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6533 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6566 | 16 | — | 0100-giac-1.js |
| definitionKept | 6584 | 23 | — | 0100-giac-1.js |
| definitionMade | 6607 | 11 | — | 0100-giac-1.js |
| setInput | 6618 | 13 | — | 0100-giac-1.js |
| hasAns | 6637 | 1 | — | 0110-giac-2.js |
| ansResolved | 6638 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6659 | 7 | — | 0110-giac-2.js |
| announce | 6691 | 7 | — | 0110-giac-2.js |
| formBoxes | 6721 | 1 | — | 0110-giac-2.js |
| cfRow | 6723 | 1 | — | 0110-giac-2.js |
| cfCol | 6724 | 1 | — | 0110-giac-2.js |
| cfOp | 6725 | 1 | — | 0110-giac-2.js |
| cfBig | 6726 | 1 | — | 0110-giac-2.js |
| cfT | 6727 | 1 | — | 0110-giac-2.js |
| cfLbl | 6728 | 1 | — | 0110-giac-2.js |
| textWidth | 6828 | 1 | — | 0110-giac-2.js |
| cfTeX | 6830 | 1 | — | 0110-giac-2.js |
| renderTeX | 6831 | 4 | — | 0110-giac-2.js |
| scanBox | 6839 | 11 | — | 0110-giac-2.js |
| boxText | 6851 | 5 | — | 0110-giac-2.js |
| asUnknown | 6859 | 5 | — | 0110-giac-2.js |
| formUnknown | 6867 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6869 | 9 | — | 0110-giac-2.js |
| formVar | 6879 | 5 | — | 0110-giac-2.js |
| formValue | 6884 | 10 | — | 0110-giac-2.js |
| eqNames | 6895 | 4 | — | 0110-giac-2.js |
| countEq | 6899 | 1 | — | 0110-giac-2.js |
| formProblems | 6901 | 36 | — | 0110-giac-2.js |
| formMissing | 6938 | 9 | — | 0110-giac-2.js |
| openForm | 6948 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7071 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7133 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7157 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7207 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7211 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7246 | 7 | — | 0110-giac-2.js |
| showCellPos | 7253 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7258 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7287 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7297 | 1 | — | 0110-giac-2.js |
| buildEquations | 7298 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7332 | 2 | — | 0110-giac-2.js |
| removeEquation | 7334 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7345 | 6 | — | 0110-giac-2.js |
| eqSide | 7352 | 5 | — | 0110-giac-2.js |
| solveExpr | 7357 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7371 | 4 | — | 0110-giac-2.js |
| closeForm | 7375 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7387 | 4 | — | 0110-giac-2.js |
| focusBox | 7394 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7403 | 11 | — | 0110-giac-2.js |
| formEnter | 7417 | 17 | — | 0110-giac-2.js |
| formChanged | 7434 | 68 | — | 0110-giac-2.js |
| revealResult | 7506 | 14 | — | 0110-giac-2.js |
| formInsert | 7521 | 16 | — | 0110-giac-2.js |
| formCalculate | 7537 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7570 | 8 | — | 0110-giac-2.js |
| formRestore | 7578 | 8 | — | 0110-giac-2.js |
| formRemember | 7587 | 19 | — | 0110-giac-2.js |
| keepDraft | 7609 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7614 | 5 | — | 0110-giac-2.js |
| formStep | 7620 | 14 | — | 0110-giac-2.js |
| formClear | 7634 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7645 | 23 | — | 0110-giac-2.js |
| matrixCells | 7669 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7679 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7692 | 8 | — | 0110-giac-2.js |
| tableIn | 7709 | 19 | — | 0110-giac-2.js |
| splitRow | 7728 | 1 | — | 0110-giac-2.js |
| pasteValue | 7745 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7753 | 10 | — | 0110-giac-2.js |
| pastedValues | 7764 | 7 | — | 0110-giac-2.js |
| pastedCells | 7772 | 8 | — | 0110-giac-2.js |
| pasteText | 7782 | 6 | — | 0110-giac-2.js |
| clipApi | 7791 | 1 | — | 0110-giac-2.js |
| clipShow | 7794 | 4 | — | 0110-giac-2.js |
| clipLook | 7798 | 8 | — | 0110-giac-2.js |
| clipPaste | 7806 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7819 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7888 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7897 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7926 | 27 | — | 0110-giac-2.js |
| parseBlock | 7954 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7968 | 21 | — | 0110-giac-2.js |
| formPaste | 7989 | 28 | — | 0110-giac-2.js |
| splitTop | 8019 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8030 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8073 | 9 | — | 0110-giac-2.js |
| hasX | 8088 | 1 | — | 0110-giac-2.js |
| r6 | 8089 | 1 | — | 0110-giac-2.js |
| eqVars | 8090 | 4 | — | 0110-giac-2.js |
| formGraphable | 8094 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8114 | 12 | — | 0110-giac-2.js |
| around | 8126 | 1 | — | 0110-giac-2.js |
| pairText | 8128 | 1 | — | 0110-giac-2.js |
| formGraph | 8129 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8213 | 11 | — | 0120-giac-3.js |
| plotSystem | 8225 | 15 | — | 0120-giac-3.js |
| matrixRows | 8251 | 15 | — | 0120-giac-3.js |
| graphRoute | 8266 | 39 | — | 0120-giac-3.js |
| graphOf | 8305 | 23 | — | 0120-giac-3.js |
| graphLabel | 8329 | 2 | — | 0120-giac-3.js |
| plottable | 8336 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8348 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8365 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8375 | 1 | — | 0120-giac-3.js |
| beforeClose | 8377 | 4 | — | 0120-giac-3.js |
| selectBox | 8383 | 17 | — | 0120-giac-3.js |
| firstPart | 8402 | 1 | — | 0120-giac-3.js |
| referenceParts | 8416 | 1 | — | 0120-giac-3.js |
| referenceText | 8417 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8418 | 1 | — | 0120-giac-3.js |
| lineRefs | 8420 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8421 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8448 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8470 | 1 | — | 0120-giac-3.js |
| asValue | 8473 | 1 | — | 0120-giac-3.js |
| refsPut | 8475 | 23 | — | 0120-giac-3.js |
| putAns | 8504 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8515 | 1 | — | 0120-giac-3.js |
| isOwnName | 8526 | 1 | — | 0120-giac-3.js |
| ansApart | 8527 | 1 | — | 0120-giac-3.js |
| ansFixed | 8528 | 12 | — | 0120-giac-3.js |
| ansNot | 8540 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8555 | 1 | — | 0120-giac-3.js |
| hasConstant | 8588 | 4 | — | 0120-giac-3.js |
| madeFunction | 8593 | 1 | — | 0120-giac-3.js |
| rowValue | 8595 | 10 | — | 0120-giac-3.js |
| wrapValue | 8610 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8613 | 7 | — | 0120-giac-3.js |
| roundHowText | 8621 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8627 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8633 | 1 | — | 0120-giac-3.js |
| sureZeros | 8638 | 6 | — | 0120-giac-3.js |
| endsOf | 8645 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8649 | 1 | — | 0120-giac-3.js |
| farFrom | 8651 | 8 | — | 0120-giac-3.js |
| halfUlp | 8660 | 1 | — | 0120-giac-3.js |
| keptValue | 8668 | 11 | — | 0120-giac-3.js |
| applyUnc | 8681 | 1 | — | 0120-giac-3.js |
| settlePM | 8686 | 1 | — | 0120-giac-3.js |
| settleUnc | 8691 | 24 | — | 0120-giac-3.js |
| pmRight | 8732 | 1 | — | 0120-giac-3.js |
| lossKind | 8733 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8748 | 1 | — | 0120-giac-3.js |
| lossFound | 8752 | 18 | — | 0120-giac-3.js |
| settleLoss | 8772 | 35 | — | 0120-giac-3.js |
| lossPreview | 8809 | 6 | — | 0120-giac-3.js |
| decParts | 8817 | 1 | — | 0120-giac-3.js |
| sigDigits | 8819 | 1 | — | 0120-giac-3.js |
| roundSig | 8821 | 1 | — | 0120-giac-3.js |
| decAgree | 8823 | 1 | — | 0120-giac-3.js |
| curPrecision | 8825 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8829 | 1 | — | 0120-giac-3.js |
| ansBack | 8845 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8862 | 1 | — | 0120-giac-3.js |
| bigGet | 8868 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8871 | 1 | — | 0120-giac-3.js |
| bigTried | 8872 | 1 | — | 0120-giac-3.js |
| hpGet | 8873 | 1 | — | 0120-giac-3.js |
| selUnc | 8877 | 5 | — | 0120-giac-3.js |
| lineUsable | 8883 | 1 | — | 0120-giac-3.js |
| refApprox | 8885 | 7 | — | 0120-giac-3.js |
| refineRefs | 8896 | 36 | — | 0120-giac-3.js |
| askExact | 8942 | 8 | — | 0120-giac-3.js |
| askValue | 8950 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8966 | 23 | — | 0120-giac-3.js |
| knowSure | 8991 | 26 | — | 0120-giac-3.js |
| sureRefs | 9018 | 6 | — | 0120-giac-3.js |
| lineAgain | 9029 | 1 | — | 0120-giac-3.js |
| ungrouped | 9030 | 1 | — | 0120-giac-3.js |
| bigExact | 9031 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9072 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9084 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9090 | 4 | — | 0120-giac-3.js |
| insertResult | 9095 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9133 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9142 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9144 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9150 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9151 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9159 | 1 | — | 0120-giac-3.js |
| renderHistory | 9167 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9206 | 6 | — | 0120-giac-3.js |
| drawOlder | 9212 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9229 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9233 | 12 | — | 0120-giac-3.js |
| seenExpr | 9246 | 1 | — | 0120-giac-3.js |
| historyItem | 9248 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9313 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9339 | 16 | — | 0120-giac-3.js |
| oneItems | 9362 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9363 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9364 | 11 | — | 0120-giac-3.js |
| oneLines | 9375 | 19 | — | 0120-giac-3.js |
| edgeFade | 9396 | 6 | — | 0120-giac-3.js |
| fadeSel | 9407 | 1 | — | 0120-giac-3.js |
| fadesIn | 9408 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9421 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9434 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9468 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9490 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9491 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9499 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9534 | 1 | — | 0120-giac-3.js |
| historyMenu | 9535 | 93 | — | 0120-giac-3.js |
| functionOfX | 9630 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9639 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9654 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9713 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9720 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9730 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9742 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9757 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9762 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9775 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9777 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9790 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9793 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9814 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9820 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9821 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9828 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9858 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9859 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9863 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9882 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 10001 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10049 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10239 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10304 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10339 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10360 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11474 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11488 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11491 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11497 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11498 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11515 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11519 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11520 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11532 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11542 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11604 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11644 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11777 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11793 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11793 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11794 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11843 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11846 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11899 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11906 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11907 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11919 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11920 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11921 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11922 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11928 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11957 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11964 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11976 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11985 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 12001 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 12055 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12096 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12105 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12114 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12123 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12133 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12149 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12157 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12163 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12179 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12183 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12195 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12196 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12198 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12201 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12207 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12223 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12224 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12226 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12233 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12254 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12265 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12276 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12299 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12309 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12319 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12326 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12334 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12335 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12384 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12388 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12400 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12454 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12466 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12484 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12485 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12486 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12486 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12486 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12490 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12501 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12502 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12508 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12525 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12532 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12543 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12551 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12579 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12581 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12595 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12610 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12643 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12657 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12664 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12665 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12683 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12688 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12851 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12862 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12880 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12889 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12910 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12916 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12937 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12943 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12953 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12968 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 13001 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 13006 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 13045 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 13073 | 4 | — | 0150-a-line-of-the.js |
| layers | 13077 | 18 | — | 0150-a-line-of-the.js |
| panel | 13097 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13143 | 73 | — | 0150-a-line-of-the.js |
| fitTitle | 13219 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13250 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13267 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13318 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13348 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13376 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13381 | 14 | — | 0160-examples.js |
| runStarter | 13395 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13405 | 1 | — | 0160-examples.js |
| useExample | 13547 | 4 | — | 0160-examples.js |
| openExamples | 13551 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13587 | 8 | — | 0170-catalogs.js |
| readCatalog | 13610 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13680 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13688 | 7 | — | 0170-catalogs.js |
| catName | 13736 | 1 | — | 0170-catalogs.js |
| openCatalog | 13906 | 67 | — | 0170-catalogs.js |
| localName | 13978 | 8 | — | 0170-catalogs.js |
| catalogRow | 13986 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 14028 | 6 | — | 0170-catalogs.js |
| argSep | 14036 | 1 | — | 0170-catalogs.js |
| syntaxText | 14037 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14048 | 4 | — | 0170-catalogs.js |
| useItem | 14052 | 5 | — | 0170-catalogs.js |
| unitText | 14095 | 5 | — | 0170-catalogs.js |
| loadSugData | 14100 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14107 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14135 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14151 | 15 | — | 0170-catalogs.js |
| unitsIn | 14168 | 14 | — | 0170-catalogs.js |
| unitNote | 14182 | 1 | — | 0170-catalogs.js |
| conversionChips | 14245 | 13 | — | 0170-catalogs.js |
| nameChips | 14260 | 40 | — | 0170-catalogs.js |
| ownChips | 14301 | 7 | — | 0170-catalogs.js |
| unitCategory | 14309 | 4 | — | 0170-catalogs.js |
| showSuggest | 14313 | 11 | — | 0170-catalogs.js |
| applySuggest | 14325 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14351 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14393 | 62 | — | 0170-catalogs.js |
| argContext | 14461 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14479 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14516 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14550 | 1 | — | 0180-plot.js |
| topParts | 14552 | 12 | — | 0180-plot.js |
| topEquals | 14565 | 9 | — | 0180-plot.js |
| polarText | 14575 | 1 | — | 0180-plot.js |
| lineItems | 14577 | 28 | — | 0180-plot.js |
| equal2dKey | 14609 | 1 | — | 0180-plot.js |
| equal2dFor | 14610 | 9 | — | 0180-plot.js |
| plotItems | 14619 | 7 | — | 0180-plot.js |
| itemDefines | 14629 | 1 | — | 0180-plot.js |
| boxKind | 14644 | 1 | — | 0180-plot.js |
| tRange | 14646 | 1 | — | 0180-plot.js |
| sampleCurve | 14648 | 28 | — | 0180-plot.js |
| marchCells | 14678 | 48 | — | 0180-plot.js |
| gridAxis | 14726 | 1 | — | 0180-plot.js |
| computeImplicit | 14728 | 50 | — | 0180-plot.js |
| implicitWindow | 14779 | 8 | — | 0180-plot.js |
| shownExpr | 14790 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14802 | 1 | — | 0190-sliders.js |
| fkLetters | 14805 | 4 | — | 0190-sliders.js |
| sliderLetters | 14809 | 10 | — | 0190-sliders.js |
| withSliders | 14820 | 4 | — | 0190-sliders.js |
| sliderOf | 14827 | 9 | — | 0190-sliders.js |
| sliderSet | 14836 | 5 | — | 0190-sliders.js |
| sliderValues | 14841 | 5 | — | 0190-sliders.js |
| sliderShown | 14846 | 1 | — | 0190-sliders.js |
| sliderBox | 14849 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14977 | 22 | — | 0190-sliders.js |
| sliderGif | 15001 | 39 | — | 0190-sliders.js |
| frameWithBand | 15041 | 12 | — | 0190-sliders.js |
| closedCurve | 15055 | 6 | — | 0190-sliders.js |
| selfCrossings | 15067 | 35 | — | 0190-sliders.js |
| crossesItself | 15102 | 40 | — | 0190-sliders.js |
| polarCover | 15151 | 42 | — | 0190-sliders.js |
| overlapShare | 15193 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15233 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15264 | 1 | — | 0190-sliders.js |
| curveValue | 15265 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15286 | 23 | — | 0190-sliders.js |
| computeCurves | 15309 | 12 | — | 0190-sliders.js |
| curvesBox | 15322 | 8 | — | 0190-sliders.js |
| drawCurves | 15330 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15350 | 10 | — | 0190-sliders.js |
| openPlot | 15360 | 213 | — | 0190-sliders.js |
| openPlotWith | 15581 | 30 | — | 0190-sliders.js |
| askEngine | 15616 | 4 | — | 0190-sliders.js |
| askNumber | 15625 | 4 | — | 0190-sliders.js |
| askText | 15631 | 1 | — | 0190-sliders.js |
| withoutC | 15635 | 8 | — | 0190-sliders.js |
| applyPending | 15644 | 45 | — | 0190-sliders.js |
| compute | 15703 | 100 | — | 0190-sliders.js |
| autoView | 15803 | 58 | — | 0190-sliders.js |
| ctlRoom | 15862 | 4 | — | 0190-sliders.js |
| withoutRoom | 15867 | 5 | — | 0190-sliders.js |
| gifRoom | 15873 | 5 | — | 0190-sliders.js |
| niceStep | 15878 | 6 | — | 0190-sliders.js |
| fmt | 15885 | 7 | — | 0190-sliders.js |
| gridValues | 15894 | 8 | — | 0190-sliders.js |
| viewOk | 15903 | 4 | — | 0190-sliders.js |
| draw | 15907 | 108 | — | 0190-sliders.js |
| gripX | 16017 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 16018 | 28 | — | 0190-sliders.js |
| shortValue | 16048 | 10 | — | 0190-sliders.js |
| zoom | 16058 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16089 | 134 | — | 0190-sliders.js |
| showPoint | 16223 | 22 | — | 0190-sliders.js |
| setItems | 16246 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16278 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16326 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16327 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16332 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16351 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16355 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16356 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16371 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16400 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16414 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16439 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16502 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16507 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16514 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16526 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16540 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16546 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16555 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16581 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16599 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16623 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16635 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16644 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16657 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16677 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16700 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16708 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16710 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16724 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16750 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16752 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16758 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16780 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16782 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16802 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16825 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16831 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16839 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16861 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16892 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16898 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16908 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16940 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16960 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16962 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16972 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16990 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16998 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 17007 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 17037 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17049 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17062 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17064 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17069 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17075 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17076 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17078 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17079 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17086 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17096 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17104 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17156 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17177 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17182 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17190 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17205 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17237 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17306 | 65 | — | 0230-area.js |
| syncAreaBox | 17372 | 8 | — | 0230-area.js |
| setAreaOpen | 17382 | 11 | — | 0230-area.js |
| revToggled | 17395 | 11 | — | 0230-area.js |
| revFailed | 17414 | 6 | — | 0230-area.js |
| revLit | 17420 | 1 | — | 0230-area.js |
| revTo3d | 17421 | 25 | — | 0230-area.js |
| revHint | 17448 | 13 | — | 0230-area.js |
| revReady | 17463 | 7 | — | 0230-area.js |
| buildShapes | 17474 | 27 | — | 0230-area.js |
| buildShapes2d | 17501 | 1 | — | 0230-area.js |
| drawShape2d | 17504 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17516 | 23 | — | 0230-area.js |
| areaG | 17539 | 1 | — | 0230-area.js |
| areaTyped | 17543 | 1 | — | 0230-area.js |
| areaPairChanged | 17544 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17616 | 16 | — | 0230-area.js |
| findCrossings | 17636 | 52 | — | 0230-area.js |
| crossingsOver | 17691 | 12 | — | 0230-area.js |
| placeDigits | 17706 | 1 | — | 0230-area.js |
| short | 17707 | 1 | — | 0230-area.js |
| splitRoots | 17709 | 8 | — | 0230-area.js |
| computeArea | 17720 | 12 | — | 0230-area.js |
| areaNotDrawn | 17733 | 10 | — | 0230-area.js |
| areaKey | 17744 | 4 | — | 0230-area.js |
| showAreaMode | 17748 | 7 | — | 0230-area.js |
| setAreaMode | 17755 | 11 | — | 0230-area.js |
| revealArea | 17767 | 9 | — | 0230-area.js |
| computeAreaOnly | 17777 | 95 | — | 0230-area.js |
| seriesY | 17874 | 11 | — | 0230-area.js |
| drawArea | 17885 | 88 | — | 0230-area.js |
| fmtK | 17974 | 5 | — | 0230-area.js |
| revState | 17980 | 4 | — | 0230-area.js |
| revUndoable | 17984 | 12 | — | 0230-area.js |
| revRestore | 17996 | 7 | — | 0230-area.js |
| revOpen | 18004 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 18023 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 18024 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 18026 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 18031 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18043 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18046 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18059 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18074 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18123 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18130 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18137 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18148 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18171 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18192 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18206 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18216 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18220 | 54 | — | 0240-solids-of-revolution.js |
| cutSep | 18275 | 1 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18275 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18277 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18423 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18450 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18541 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18687 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18719 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18732 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18748 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18749 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18751 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18763 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18776 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18783 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18787 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18798 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 19004 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 19021 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19187 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19205 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19208 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19232 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19252 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19259 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19284 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19297 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19363 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19476 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19511 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19524 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19554 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19576 | 1 | — | 0260-volume.js |
| shapeTo3d | 19578 | 7 | — | 0260-volume.js |
| buildVolume3d | 19585 | 147 | — | 0260-volume.js |
| volumeAuto | 19734 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19746 | 7 | — | 0260-volume.js |
| drawSphere | 19755 | 26 | — | 0260-volume.js |
| clearVolume | 19782 | 8 | — | 0260-volume.js |
| setVolumeShade | 19792 | 15 | — | 0260-volume.js |
| solidNow | 19815 | 7 | — | 0260-volume.js |
| showSolidValues | 19822 | 17 | — | 0260-volume.js |
| solidRefresh | 19840 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19845 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19852 | 30 | — | 0260-volume.js |
| volumeSetup | 19883 | 10 | — | 0260-volume.js |
| realRegion | 19903 | 10 | — | 0260-volume.js |
| findRealRegion | 19913 | 58 | — | 0260-volume.js |
| signChanges | 19972 | 9 | — | 0260-volume.js |
| polar | 19981 | 1 | — | 0260-volume.js |
| regionExpr | 19984 | 6 | — | 0260-volume.js |
| regionNumeric | 19992 | 10 | — | 0260-volume.js |
| regionDigits | 20003 | 1 | — | 0260-volume.js |
| regionExact | 20009 | 1 | — | 0260-volume.js |
| regionIntegral | 20012 | 8 | — | 0260-volume.js |
| aboutValue | 20021 | 1 | — | 0260-volume.js |
| computeVolume | 20024 | 32 | — | 0260-volume.js |
| encOffer | 20059 | 9 | — | 0260-volume.js |
| computeSurface | 20070 | 71 | — | 0260-volume.js |
| encD | 20164 | 1 | — | 0260-volume.js |
| encGrid | 20166 | 5 | — | 0260-volume.js |
| encParts | 20172 | 22 | — | 0260-volume.js |
| encEdge | 20196 | 14 | — | 0260-volume.js |
| nearSimples | 20211 | 12 | — | 0260-volume.js |
| nearSimple | 20223 | 1 | — | 0260-volume.js |
| shiftSq | 20225 | 1 | — | 0260-volume.js |
| encValues | 20227 | 1 | — | 0260-volume.js |
| encRound | 20229 | 39 | — | 0260-volume.js |
| encRect | 20270 | 33 | — | 0260-volume.js |
| encSum | 20305 | 28 | — | 0260-volume.js |
| encNumeric | 20335 | 6 | — | 0260-volume.js |
| encText | 20342 | 12 | — | 0260-volume.js |
| encExpr | 20356 | 13 | — | 0260-volume.js |
| encIntegral | 20371 | 20 | — | 0260-volume.js |
| encRegion | 20394 | 34 | — | 0260-volume.js |
| computeEnclosed | 20429 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20519 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20520 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20533 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20545 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20566 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20568 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20668 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20741 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20758 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20758 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20760 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20768 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20783 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20791 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20797 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20832 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20842 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20854 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20938 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20944 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20953 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 21032 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 21034 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21043 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21068 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21099 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21165 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21185 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21198 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21209 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21210 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21216 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21274 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21275 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21275 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21276 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21277 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21278 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21279 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21316 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21330 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21331 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21337 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21361 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21370 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21405 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21412 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21415 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21422 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21440 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21447 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21475 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21481 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21482 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21672 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21685 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21735 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21743 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21759 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21793 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21811 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21812 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21819 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21825 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21837 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21842 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21857 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21876 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21897 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21947 | 10 | — | 0290-3d-plot-1.js |
| labText | 21958 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21961 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21962 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21973 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21988 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21993 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 22012 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 22027 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22056 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22058 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22060 | 1 | — | 0290-3d-plot-1.js |
| digits | 22062 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22072 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22076 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22083 | 29 | — | 0290-3d-plot-1.js |
| digText | 22113 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22122 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22124 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22126 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22130 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22142 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22222 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22231 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22247 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22254 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22429 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22456 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22485 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22506 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22518 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22531 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22544 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22602 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22605 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22634 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22712 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22743 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22784 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22829 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22836 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22842 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22851 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22856 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22862 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22863 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22864 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22868 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22869 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22870 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22878 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22930 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22954 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 23011 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23041 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23074 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23098 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23105 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23164 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23171 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23382 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23401 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23444 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23447 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23448 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23450 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23454 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23460 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23575 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23624 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23644 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23779 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23792 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23849 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23970 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24135 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24178 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24379 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24400 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24402 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24413 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24432 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24463 | 1 | — | 0310-3d-plot-3.js |
| pp | 24465 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24468 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24475 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24485 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24492 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24530 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24570 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24578 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24585 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24615 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24617 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24624 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24641 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24655 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24730 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24845 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24915 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24944 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24997 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 25022 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25081 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25093 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25345 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25349 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26138 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26151 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26172 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26203 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26423 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26424 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26426 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26435 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26436 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26440 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26448 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26449 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26455 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26466 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26467 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26480 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26513 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26527 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26547 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26569 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26592 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26612 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26629 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26634 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26640 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26654 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26655 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26680 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26706 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26720 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26745 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26755 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26765 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26792 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27339 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27345 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27349 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27350 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27351 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27357 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27376 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27434 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27438 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27444 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27452 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27465 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27679 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27736 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27739 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27742 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27743 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27744 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27770 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27777 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27789 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27798 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27818 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27841 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27847 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27851 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27870 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27908 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27952 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27986 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27988 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27989 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27995 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27997 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 28009 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 28022 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 28034 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28045 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28064 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28077 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28099 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28106 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28118 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28123 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28168 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28196 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28211 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28259 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28507 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28532 | 14 | — | 0380-user-definitions.js |
| noteNames | 28547 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28566 | 8 | — | 0380-user-definitions.js |
| noArgument | 28575 | 1 | — | 0380-user-definitions.js |
| savedForm | 28577 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28582 | 30 | — | 0380-user-definitions.js |
| renameDef | 28616 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28627 | 5 | — | 0380-user-definitions.js |
| defsNow | 28683 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28689 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28705 | 1 | — | 0380-user-definitions.js |
| openDefs | 28706 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28861 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28869 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28888 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28923 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28934 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28935 | 5 | — | 0400-history-search-selection.js |
| againFor | 28943 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28950 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28957 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28967 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28971 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 29019 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 29031 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29052 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29064 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29077 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29090 | 1 | — | 0400-history-search-selection.js |
| selParts | 29094 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29103 | 48 | — | 0400-history-search-selection.js |
| selKey | 29156 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29157 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29185 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29214 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29222 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29251 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29258 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29272 | 15 | — | 0400-history-search-selection.js |
| putSum | 29288 | 37 | — | 0400-history-search-selection.js |
| selMore | 29325 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29363 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29368 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29380 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29381 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29397 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29406 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29444 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29458 | 7 | — | 0410-memory-keys.js |
| showMemory | 29465 | 12 | — | 0410-memory-keys.js |
| memOp | 29483 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29503 | 1 | — | 0410-memory-keys.js |
| memRecall | 29512 | 3 | — | 0410-memory-keys.js |
| memAdd | 29517 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29592 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29603 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29608 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29623 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29641 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29656 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29673 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29678 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29695 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29705 | 5 | — | 0420-what-is-new.js |
| CARDS | 29712 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29724 | 5 | — | 0420-what-is-new.js |
| closeNews | 29731 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29732 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29776 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29799 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29800 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29803 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29814 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29816 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29844 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29850 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29858 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29863 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29873 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29923 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29925 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29941 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29951 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29961 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29969 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29971 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29992 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 30014 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 30032 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 30041 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30058 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30061 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30067 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30076 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30086 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30097 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30122 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30126 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30133 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30154 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30155 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30169 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30175 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30181 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30196 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30300 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30307 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30335 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30341 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30350 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30357 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30364 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30370 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30375 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30380 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30381 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30382 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30391 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30396 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30407 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30414 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30438 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30441 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30455 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30456 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30465 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30496 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30506 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30511 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30514 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30517 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30521 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30532 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30551 | 258 | — | 0440-everyday-calculations.js |
| showTable | 30811 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30828 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30830 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30838 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30842 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30849 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30858 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30865 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30872 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30895 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30896 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30902 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30906 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30918 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30932 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30996 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 31029 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 31030 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31119 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31136 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31141 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31147 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31185 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31187 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31189 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31192 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31199 | 1 | — | 0440-everyday-calculations.js |
| grown | 31202 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31207 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31321 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31323 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31363 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31370 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31372 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31373 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31375 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31375 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31377 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31379 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31382 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31386 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31386 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31388 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31389 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31390 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31392 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31394 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31407 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31411 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31412 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31416 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31476 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31484 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31491 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31506 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31595 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31694 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31768 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31819 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31896 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31940 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31950 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 32012 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 32019 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 32021 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 32041 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 32042 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 32043 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 32045 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 32048 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 32049 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 32095 | 18 | — | 0445-everyday-calculations-2.js |
| hmText | 32113 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32117 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32123 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32129 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32176 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32192 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32194 | 5 | — | 0460-statistics-1.js |
| statNum | 32200 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32215 | 5 | — | 0460-statistics-1.js |
| statVal | 32224 | 4 | — | 0460-statistics-1.js |
| statPlain | 32236 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32247 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32259 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32271 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32284 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32291 | 4 | — | 0460-statistics-1.js |
| statMedian | 32301 | 1 | — | 0460-statistics-1.js |
| statSum | 32305 | 5 | — | 0460-statistics-1.js |
| statDevs | 32312 | 4 | — | 0460-statistics-1.js |
| statOne | 32317 | 17 | — | 0460-statistics-1.js |
| allSame | 32337 | 1 | — | 0460-statistics-1.js |
| statLine | 32340 | 17 | — | 0460-statistics-1.js |
| statR2 | 32360 | 9 | — | 0460-statistics-1.js |
| statModels | 32370 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32495 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32509 | 1 | — | 0460-statistics-1.js |
| notePut | 32510 | 1 | — | 0460-statistics-1.js |
| noteSum | 32511 | 1 | — | 0460-statistics-1.js |
| cellPut | 32514 | 1 | — | 0460-statistics-1.js |
| cellSum | 32515 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32516 | 21 | — | 0460-statistics-1.js |
| slipKey | 32565 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32567 | 155 | — | 0460-statistics-1.js |
| importDecode | 32739 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32757 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32778 | 7 | — | 0460-statistics-1.js |
| importParse | 32786 | 33 | — | 0460-statistics-1.js |
| importFailText | 32819 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32833 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32848 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32924 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32948 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32954 | 2 | — | 0460-statistics-1.js |
| noteWord | 32958 | 1 | — | 0460-statistics-1.js |
| noteUses | 32960 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32974 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33687 | 9 | — | 0470-statistics-2.js |
| DISTS | 33697 | 7 | — | 0470-statistics-2.js |
| distCheck | 33706 | 7 | — | 0470-statistics-2.js |
| distPdf | 33714 | 14 | — | 0470-statistics-2.js |
| distMoments | 33749 | 7 | — | 0470-statistics-2.js |
| distRange | 33756 | 8 | — | 0470-statistics-2.js |
| distExpr | 33770 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33785 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33805 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33848 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33876 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33892 | 8 | — | 0470-statistics-2.js |
| tickNum | 33900 | 1 | — | 0470-statistics-2.js |
| binStep | 33904 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33915 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33917 | 1 | — | 0470-statistics-2.js |
| statsNow | 33923 | 1 | — | 0470-statistics-2.js |
| statsWith | 33930 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33942 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33965 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33979 | 756 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34739 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34745 | 5 | — | 0470-statistics-2.js |
| unitKind | 34763 | 1 | — | 0470-statistics-2.js |
| convUnits | 34766 | 1 | — | 0470-statistics-2.js |
| unitShort | 34768 | 1 | — | 0470-statistics-2.js |
| unitName | 34770 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34772 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34773 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34775 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34777 | 4 | — | 0470-statistics-2.js |
| plainText | 34787 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34789 | 6 | — | 0470-statistics-2.js |
| currencySign | 34796 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34803 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34809 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34811 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34814 | 1 | — | 0470-statistics-2.js |
| unitParts | 34816 | 13 | — | 0470-statistics-2.js |
| unitWords | 34830 | 1 | — | 0470-statistics-2.js |
| unitFind | 34832 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34854 | 33 | — | 0470-statistics-2.js |
| openConverter | 34889 | 5 | — | 0470-statistics-2.js |
| convertPane | 34901 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34908 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35372 | 7 | — | 0480-tools-1.js |
| toolTexts | 35384 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35397 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35406 | 4 | — | 0480-tools-1.js |
| toolMoment | 35415 | 1 | — | 0480-tools-1.js |
| toolCopy | 35416 | 1 | — | 0480-tools-1.js |
| toolKeep | 35417 | 1 | — | 0480-tools-1.js |
| toolMemo | 35419 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35420 | 1 | — | 0480-tools-1.js |
| itApi | 35421 | 8 | — | 0480-tools-1.js |
| loadCAD | 35430 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35436 | 4 | — | 0480-tools-1.js |
| cadApi | 35440 | 12 | — | 0480-tools-1.js |
| openCAD | 35452 | 4 | — | 0480-tools-1.js |
| pickCad | 35458 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35483 | 8 | — | 0480-tools-1.js |
| cadArrived | 35491 | 26 | — | 0480-tools-1.js |
| loadAR | 35518 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35521 | 4 | — | 0480-tools-1.js |
| arApi | 35527 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35534 | 3 | — | 0480-tools-1.js |
| loadTech | 35540 | 4 | — | 0480-tools-1.js |
| jsonOf | 35544 | 1 | — | 0480-tools-1.js |
| techApi | 35545 | 23 | — | 0480-tools-1.js |
| openTech | 35568 | 3 | — | 0480-tools-1.js |
| openToolLine | 35572 | 1 | — | 0480-tools-1.js |
| itKindOf | 35577 | 17 | — | 0480-tools-1.js |
| itWork | 35594 | 4 | — | 0480-tools-1.js |
| itPreview | 35599 | 8 | — | 0480-tools-1.js |
| itCommit | 35608 | 13 | — | 0480-tools-1.js |
| updateItBand | 35624 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35640 | 3 | — | 0480-tools-1.js |
| useTool | 35643 | 12 | — | 0480-tools-1.js |
| toolRow | 35655 | 5 | — | 0480-tools-1.js |
| openTools | 35661 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35731 | 2 | — | 0480-tools-1.js |
| PV | 35734 | 23 | — | 0480-tools-1.js |
| PHYS | 35759 | 146 | — | 0480-tools-1.js |
| typedSig | 35907 | 8 | — | 0480-tools-1.js |
| sigRound | 35919 | 17 | — | 0480-tools-1.js |
| unitShow | 35937 | 1 | — | 0480-tools-1.js |
| supNum | 35938 | 1 | — | 0480-tools-1.js |
| unitDim | 35941 | 8 | — | 0480-tools-1.js |
| closedExpr | 35952 | 1 | — | 0480-tools-1.js |
| physValue | 35953 | 16 | — | 0480-tools-1.js |
| physParse | 35970 | 6 | — | 0480-tools-1.js |
| physAsk | 35989 | 1 | — | 0480-tools-1.js |
| physGate | 35991 | 25 | — | 0480-tools-1.js |
| physSolve | 36016 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 36068 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36265 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36266 | 1 | — | 0480-tools-1.js |
| prRng | 36269 | 5 | — | 0480-tools-1.js |
| prGcd | 36274 | 1 | — | 0480-tools-1.js |
| prQ | 36275 | 1 | — | 0480-tools-1.js |
| prQtext | 36276 | 1 | — | 0480-tools-1.js |
| prPoly | 36279 | 9 | — | 0480-tools-1.js |
| prMake | 36289 | 75 | — | 0480-tools-1.js |
| prSteps | 36365 | 1 | — | 0480-tools-1.js |
| prAsk | 36366 | 6 | — | 0480-tools-1.js |
| prAnswer | 36373 | 8 | — | 0480-tools-1.js |
| prParts | 36382 | 7 | — | 0480-tools-1.js |
| prJudge | 36390 | 23 | — | 0480-tools-1.js |
| prHint | 36414 | 11 | — | 0480-tools-1.js |
| prRedo | 36425 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36426 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36427 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36431 | 2 | — | 0480-tools-1.js |
| prIsIT | 36433 | 1 | — | 0480-tools-1.js |
| prSub | 36434 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36435 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36436 | 76 | — | 0480-tools-1.js |
| prAskIT | 36512 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36538 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36550 | 18 | — | 0480-tools-1.js |
| prHintIT | 36569 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36597 | 32 | — | 0480-tools-1.js |
| itGoName | 36745 | 6 | — | 0490-tools-2.js |
| itGo | 36751 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36756 | 23 | — | 0490-tools-2.js |
| openITIndex | 36779 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36793 | 13 | — | 0490-tools-2.js |
| prPrint | 36806 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36816 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36926 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 37010 | 1 | — | 0490-tools-2.js |
| cardOf | 37019 | 1 | — | 0490-tools-2.js |
| levelName | 37020 | 1 | — | 0490-tools-2.js |
| openLearn | 37021 | 31 | — | 0490-tools-2.js |
| cardGraph | 37053 | 37 | — | 0490-tools-2.js |
| cardExample | 37094 | 18 | — | 0490-tools-2.js |
| cardSection | 37112 | 1 | — | 0490-tools-2.js |
| symLearned | 37129 | 1 | — | 0490-tools-2.js |
| symDictInto | 37130 | 25 | — | 0490-tools-2.js |
| symExample | 37159 | 7 | — | 0490-tools-2.js |
| symSlider | 37167 | 28 | — | 0490-tools-2.js |
| openSymCard | 37196 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37223 | 33 | — | 0490-tools-2.js |
| openCard | 37257 | 35 | — | 0490-tools-2.js |
| autoArgs | 37293 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37294 | 28 | — | 0490-tools-2.js |
| keyWhere | 37326 | 8 | — | 0490-tools-2.js |
| howShown | 37334 | 1 | — | 0490-tools-2.js |
| howGo | 37335 | 1 | — | 0490-tools-2.js |
| howRow | 37336 | 9 | — | 0490-tools-2.js |
| cardForLine | 37346 | 24 | — | 0490-tools-2.js |
| cardKeys | 37371 | 1 | — | 0490-tools-2.js |
| cardHow | 37376 | 7 | — | 0490-tools-2.js |
| lsE | 37384 | 1 | — | 0490-tools-2.js |
| lsS | 37385 | 1 | — | 0490-tools-2.js |
| ownText | 37387 | 1 | — | 0490-tools-2.js |
| lessonFill | 37398 | 10 | — | 0490-tools-2.js |
| prHow | 37410 | 1 | — | 0490-tools-2.js |
| unitSheet | 37413 | 10 | — | 0490-tools-2.js |
| newestLine | 37426 | 1 | — | 0490-tools-2.js |
| openToolId | 37427 | 1 | — | 0490-tools-2.js |
| open3dTry | 37429 | 7 | — | 0490-tools-2.js |
| needLine | 37436 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37437 | 36 | — | 0490-tools-2.js |
| openAppCard | 37473 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37492 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37497 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37505 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37515 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37549 | 8 | — | 0500-lists.js |
| openLists | 37557 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37581 | 2 | — | 0510-result-actions.js |
| copyActs | 37583 | 1 | — | 0510-result-actions.js |
| valueSheet | 37584 | 6 | — | 0510-result-actions.js |
| resultSheet | 37598 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37611 | 7 | — | 0510-result-actions.js |
| keepResult | 37626 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37636 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37822 | 24 | — | 0520-settings.js |
| openSettings | 37846 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 38055 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38097 | 1 | — | 0520-settings.js |
| updateChips | 38098 | 12 | — | 0520-settings.js |
| fitBar | 38118 | 6 | — | 0520-settings.js |
| fitEntry | 38144 | 33 | — | 0520-settings.js |
| fieldInSight | 38179 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38189 | 10 | — | 0520-settings.js |
| precisionOther | 38200 | 6 | — | 0520-settings.js |
| cycle | 38206 | 7 | — | 0520-settings.js |
| quickNow | 38217 | 1 | — | 0520-settings.js |
| quickSheet | 38218 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38240 | 6 | — | 0520-settings.js |
| saveSettings | 38251 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38269 | 5 | — | 0530-about.js |
| shareApp | 38275 | 6 | — | 0530-about.js |
| sendFeedback | 38283 | 9 | — | 0530-about.js |
| openAbout | 38292 | 53 | — | 0530-about.js |
| loadLicenses | 38346 | 10 | — | 0530-about.js |
| openLicenses | 38356 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38385 | 1 | — | 0540-pro.js |
| proPrompt | 38391 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38428 | 5 | — | 0540-pro.js |
| openTerms | 38436 | 1 | — | 0540-pro.js |
| cautionLine | 38442 | 4 | — | 0540-pro.js |
| joinSentences | 38447 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38452 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38464 | 1 | — | 0540-pro.js |
| PRO_LINE | 38466 | 24 | — | 0540-pro.js |
| PRO_INFO | 38491 | 32 | — | 0540-pro.js |
| proFeatures | 38527 | 7 | — | 0540-pro.js |
| proIco | 38557 | 6 | — | 0540-pro.js |
| freeFeatures | 38564 | 6 | — | 0540-pro.js |
| openPro | 38570 | 7 | — | 0540-pro.js |
| proStrip | 38581 | 18 | — | 0540-pro.js |
| fillPro | 38599 | 78 | — | 0540-pro.js |
| buyPro | 38677 | 4 | — | 0540-pro.js |
| restorePro | 38681 | 5 | — | 0540-pro.js |
| proChanged | 38687 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38703 | 30 | — | 0550-export.js |
| plainNumber | 38738 | 4 | — | 0550-export.js |
| clearHistImport | 38750 | 4 | histImport | 0550-export.js |
| importHistory | 38754 | 6 | histImport | 0550-export.js |
| csvContext | 38775 | 6 | — | 0550-export.js |
| readContext | 38781 | 13 | — | 0550-export.js |
| mapSnapshot | 38794 | 1 | — | 0550-export.js |
| fitFormOk | 38799 | 1 | — | 0550-export.js |
| histArith | 38800 | 1 | — | 0550-export.js |
| histValueOk | 38801 | 1 | — | 0550-export.js |
| saysExact | 38804 | 1 | — | 0550-export.js |
| keptValueOk | 38805 | 1 | — | 0550-export.js |
| histDec | 38813 | 1 | — | 0550-export.js |
| histValueCell | 38832 | 1 | — | 0550-export.js |
| histSolFits | 38835 | 9 | — | 0550-export.js |
| histValueFits | 38847 | 21 | — | 0550-export.js |
| histToolFromFile | 38872 | 15 | — | 0550-export.js |
| exprForm | 38891 | 1 | — | 0550-export.js |
| histKeyExpr | 38892 | 1 | — | 0550-export.js |
| histFromComma | 38894 | 7 | — | 0550-export.js |
| histFromFile | 38905 | 6 | — | 0550-export.js |
| histExprFromFile | 38914 | 4 | — | 0550-export.js |
| histMinute | 38920 | 1 | — | 0550-export.js |
| histFileSame | 38933 | 23 | — | 0550-export.js |
| histAnswerKey | 38959 | 6 | — | 0550-export.js |
| histSameLine | 38968 | 2 | — | 0550-export.js |
| renumberRead | 38974 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38989 | 6 | — | 0550-export.js |
| parseHistoryFile | 38996 | 102 | — | 0550-export.js |
| histCsvKey | 39124 | 1 | — | 0550-export.js |
| readHistoryFile | 39133 | 85 | histPinned | 0550-export.js |
| historyFileText | 39222 | 1 | — | 0550-export.js |
| exportHistory | 39225 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39249 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39254 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39262 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39272 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39278 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39287 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39305 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39335 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39358 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39370 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39381 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39422 | 7 | — | 0570-back-pause.js |
| resetKeys | 39433 | 5 | — | 0570-back-pause.js |
| resetSheet | 39438 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39463 | 12 | — | 0570-back-pause.js |
| undoReady | 39477 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39481 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39483 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39486 | 7 | — | 0570-back-pause.js |
| resetAll | 39493 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39523 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39532 | 23 | — | 0570-back-pause.js |
| defsOf | 39555 | 1 | — | 0570-back-pause.js |
| namesGone | 39557 | 10 | — | 0570-back-pause.js |
| putBackLater | 39570 | 7 | — | 0570-back-pause.js |
| lostSheet | 39579 | 10 | — | 0570-back-pause.js |
| resetUndo | 39589 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39650 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39659 | 4 | — | 0570-back-pause.js |
| plainObj | 39663 | 1 | — | 0570-back-pause.js |
| keptInner | 39665 | 1 | — | 0570-back-pause.js |
| nameOk | 39667 | 1 | — | 0570-back-pause.js |
| textOk | 39668 | 1 | — | 0570-back-pause.js |
| defVarOk | 39669 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39670 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39673 | 2 | — | 0570-back-pause.js |
| backupValue | 39676 | 57 | — | 0570-back-pause.js |
| backupCheck | 39736 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39785 | 4 | — | 0570-back-pause.js |
| utf8Size | 39810 | 10 | — | 0570-back-pause.js |
| megabytes | 39820 | 1 | — | 0570-back-pause.js |
| groupedInt | 39821 | 1 | — | 0570-back-pause.js |
| backupOver | 39823 | 35 | — | 0570-back-pause.js |
| backupData | 39859 | 24 | — | 0570-back-pause.js |
| backupExport | 39883 | 31 | — | 0570-back-pause.js |
| backupSaved | 39915 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39929 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39947 | 13 | — | 0570-back-pause.js |
| backupArrived | 39961 | 7 | — | 0570-back-pause.js |
| backupSheet | 39969 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39999 | 1 | — | 0570-back-pause.js |
| defineEach | 40001 | 13 | — | 0570-back-pause.js |
| backupApply | 40014 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 40065 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 40066 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40099 | 3 | — | 0580-boot.js |
| activeSkin | 40102 | 1 | — | 0580-boot.js |
| skinFace | 40104 | 6 | — | 0580-boot.js |
| openSettingAt | 40111 | 8 | — | 0580-boot.js |
| openThemes | 40120 | 5 | — | 0580-boot.js |
| closeSkinTip | 40130 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40131 | 21 | skinTip | 0580-boot.js |
| tellBars | 40155 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40165 | 7 | — | 0580-boot.js |
| addKeyHint | 40173 | 4 | — | 0580-boot.js |
| syncKeyHints | 40177 | 6 | — | 0580-boot.js |
| fitKeyHints | 40185 | 13 | — | 0580-boot.js |
| applyTheme | 40199 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40233 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40259 | 18 | — | 0580-boot.js |
| chooseLanguage | 40280 | 5 | — | 0580-boot.js |
| langAutoLabel | 40286 | 5 | — | 0580-boot.js |
| langAutoNote | 40291 | 1 | — | 0580-boot.js |
| setLanguage | 40292 | 27 | — | 0580-boot.js |
| laterScript | 40348 | 23 | — | 0580-boot.js |
| holdTaps | 40373 | 18 | — | 0580-boot.js |
| readKatex | 40392 | 19 | — | 0580-boot.js |
| wordsMoved | 40415 | 7 | — | 0580-boot.js |
| afterStart | 40422 | 1 | — | 0580-boot.js |
| boot | 40423 | 38 | — | 0580-boot.js |
| startEngine | 40463 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40465 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40512 | 7 | — | 0580-boot.js |
