# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,232、ページの関数の一番上の関数 1,847、共有の変数（let）120。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25124 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33681 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32676 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26567 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5955 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34606 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30298 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24868 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28032 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15139 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27240 | 209 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37538 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18574 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 23953 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9954 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21257 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35766 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22946 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22029 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18797 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12502 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23745 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32269 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28473 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19361 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35457 | 146 | tools | 0480-tools-1.js |
| revShells | 18053 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18317 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5253 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15868 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12672 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2882 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1923 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1744 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11698 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1930 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2440 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28654 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9081 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28797 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32548 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1927 | 63 | 2 | keepLine, releaseKept |
| histSel | 1904 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1932 | 8 | 2 | liveCell, liveCellOff |
| page | 2208 | 8 | 2 | setPage, settingsChanged |
| sugData | 13870 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1906 | 5 | 2 | memAdd, memOp |
| backupTip | 39755 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1904 | 4 | 2 | closeNews, showNews |
| fromBand | 1933 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5877 | 4 | 2 | commit, commitWork |
| stopping | 5877 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39820 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1932 | 2 | 2 | liveCell, liveCellOff |
| refitT | 932 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1018 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3695 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5877 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13185 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13870 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38438 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39060 | 1 | 2 | fileSaved, saveText |
| S | 981 | 80 | 1 | openSettings |
| NF | 1050 | 46 | 1 | applyNumFmt |
| commaMode | 1050 | 32 | 1 | applyNumFmt |
| engineReady | 3695 | 13 | 1 | tryEngine |
| ansNos | 1762 | 10 | 1 | setAnsNos |
| PRO | 1302 | 6 | 1 | proChanged |
| dualKeys | 2440 | 6 | 1 | applyDualKeys |
| rpnKeys | 2395 | 5 | 1 | buildKeypad |
| digitsSeen | 29707 | 4 | 1 | digitsMark |
| histQuery | 1904 | 3 | 1 | closeHistSearch |
| liveRes | 1931 | 3 | 1 | showPreview |
| histReveal | 1936 | 3 | 1 | revealHistLine |
| histTouching | 1946 | 3 | 1 | histTouchEnd |
| pinch | 2057 | 3 | 1 | bindPinch |
| engineName | 37950 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2554 | 2 | 1 | progBand |
| rpnEl | 2754 | 2 | 1 | rpnPaint |
| previewTimer | 3695 | 2 | 1 | exprChanged |
| busyTimer | 5877 | 2 | 1 | commitWork |
| flashTimer | 6248 | 2 | 1 | flashRecorded |
| iRad | 16283 | 2 | 1 | computeCurveSolid |
| engineError | 37950 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 932 | 1 | 1 | applyTextSize |
| tapRef | 1930 | 1 | 1 | insertResult |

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
| textMax | 910 | 1 | — | 0040-settings.js |
| clampText | 911 | 1 | — | 0040-settings.js |
| textFactor | 912 | 1 | — | 0040-settings.js |
| textScale | 913 | 1 | — | 0040-settings.js |
| histScale | 914 | 1 | — | 0040-settings.js |
| wrapMode | 922 | 1 | — | 0040-settings.js |
| wrapChars | 923 | 1 | — | 0040-settings.js |
| applyWrap | 924 | 5 | — | 0040-settings.js |
| applyTextSize | 933 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 949 | 5 | refitT | 0040-settings.js |
| setTextFactor | 956 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1032 | 4 | — | 0050-number-format.js |
| localeFormat | 1039 | 11 | — | 0050-number-format.js |
| groupLike | 1057 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1072 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1114 | 14 | — | 0050-number-format.js |
| isDigit | 1128 | 1 | — | 0050-number-format.js |
| dotInComma | 1130 | 1 | — | 0050-number-format.js |
| ungroupDots | 1136 | 5 | — | 0050-number-format.js |
| unApart | 1144 | 1 | — | 0050-number-format.js |
| toInternal | 1145 | 12 | — | 0050-number-format.js |
| basedPoint | 1158 | 1 | — | 0050-number-format.js |
| toDisplay | 1163 | 1 | — | 0050-number-format.js |
| answerDisplay | 1165 | 1 | — | 0050-number-format.js |
| withSigns | 1166 | 7 | — | 0050-number-format.js |
| displayed | 1173 | 8 | — | 0050-number-format.js |
| mathSource | 1198 | 13 | — | 0050-number-format.js |
| commaMath | 1212 | 17 | — | 0050-number-format.js |
| decSign | 1230 | 1 | — | 0050-number-format.js |
| digitSpaces | 1233 | 1 | — | 0050-number-format.js |
| barsProblem | 1237 | 5 | — | 0050-number-format.js |
| givenExpr | 1244 | 4 | — | 0050-number-format.js |
| formatProblem | 1249 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1303 | 8 | — | 0060-pro.js |
| proOffered | 1311 | 1 | — | 0060-pro.js |
| hasPro | 1312 | 1 | — | 0060-pro.js |
| proGate | 1383 | 6 | — | 0060-pro.js |
| maxPrecision | 1389 | 1 | — | 0060-pro.js |
| try3dLeft | 1399 | 4 | — | 0060-pro.js |
| can3d | 1403 | 1 | — | 0060-pro.js |
| may3d | 1405 | 1 | — | 0060-pro.js |
| open3dOk | 1407 | 6 | — | 0060-pro.js |
| startTry3d | 1413 | 6 | — | 0060-pro.js |
| endTry3d | 1420 | 7 | — | 0060-pro.js |
| showTry3d | 1427 | 1 | — | 0060-pro.js |
| trycadLeft | 1432 | 1 | — | 0060-pro.js |
| trycadMark | 1436 | 1 | — | 0060-pro.js |
| trycadWasOn | 1437 | 1 | — | 0060-pro.js |
| cadOk | 1438 | 12 | — | 0060-pro.js |
| endTrycad | 1450 | 6 | — | 0060-pro.js |
| left3d | 1458 | 6 | — | 0060-pro.js |
| reviewApi | 1488 | 4 | — | 0060-pro.js |
| reviewRec | 1492 | 1 | — | 0060-pro.js |
| installTime | 1500 | 6 | — | 0060-pro.js |
| reviewWhy | 1507 | 22 | — | 0060-pro.js |
| reviewMoment | 1530 | 6 | — | 0060-pro.js |
| askReview | 1536 | 6 | — | 0060-pro.js |
| reviewNote | 1542 | 1 | — | 0060-pro.js |
| noteUse | 1548 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1553 | 9 | — | 0060-pro.js |
| reviewDone | 1563 | 7 | — | 0060-pro.js |
| decimalsOnly | 1577 | 1 | — | 0060-pro.js |
| withFraction | 1579 | 1 | — | 0060-pro.js |
| optsFor | 1580 | 4 | — | 0060-pro.js |
| addNotes | 1587 | 4 | — | 0060-pro.js |
| exactBeside | 1594 | 4 | — | 0060-pro.js |
| plainerForms | 1598 | 19 | — | 0060-pro.js |
| engineOpts | 1617 | 7 | — | 0060-pro.js |
| timeLimit | 1649 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1667 | 14 | — | 0070-history.js |
| histLineCheck | 1709 | 16 | — | 0070-history.js |
| validAnsNo | 1725 | 1 | — | 0070-history.js |
| histNoOf | 1743 | 1 | — | 0070-history.js |
| numberLines | 1746 | 6 | histNo | 0070-history.js |
| ansSkip | 1761 | 1 | — | 0070-history.js |
| setAnsNos | 1770 | 4 | ansNos | 0070-history.js |
| ansOf | 1776 | 13 | — | 0070-history.js |
| ansFollowHistory | 1791 | 9 | — | 0070-history.js |
| ansOfNow | 1801 | 7 | — | 0070-history.js |
| keepAsAns | 1810 | 15 | — | 0070-history.js |
| ansAgain | 1825 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1848 | 6 | — | 0070-history.js |
| ansNowAt | 1855 | 6 | — | 0070-history.js |
| toAsk | 1876 | 1 | — | 0070-history.js |
| askUses | 1877 | 16 | — | 0070-history.js |
| saveHistoryNow | 1894 | 1 | — | 0070-history.js |
| trimHistory | 1897 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1956 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1962 | 1 | — | 0080-elements-1.js |
| histUser | 1963 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1964 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1990 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2031 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2037 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2058 | 1 | — | 0080-elements-1.js |
| pinchApply | 2061 | 9 | — | 0080-elements-1.js |
| freezeLong | 2074 | 9 | — | 0080-elements-1.js |
| thawLong | 2083 | 1 | — | 0080-elements-1.js |
| bindPinch | 2084 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2194 | 1 | — | 0080-elements-1.js |
| makeKey | 2233 | 49 | — | 0080-elements-1.js |
| bindPress | 2285 | 25 | — | 0080-elements-1.js |
| openVarPop | 2313 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2326 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2332 | 1 | — | 0080-elements-1.js |
| symPage | 2336 | 23 | — | 0080-elements-1.js |
| symFindKey | 2361 | 1 | — | 0080-elements-1.js |
| openSymFind | 2362 | 14 | — | 0080-elements-1.js |
| symFields | 2378 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2396 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2442 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2465 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2466 | 12 | — | 0080-elements-1.js |
| setPage | 2478 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2491 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2504 | 9 | — | 0080-elements-1.js |
| progOn | 2524 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2525 | 4 | — | 0080-elements-1.js |
| progType | 2530 | 7 | — | 0080-elements-1.js |
| progInt | 2538 | 5 | — | 0080-elements-1.js |
| progParts | 2543 | 11 | — | 0080-elements-1.js |
| progBand | 2555 | 10 | progEl | 0080-elements-1.js |
| progSave | 2565 | 1 | — | 0080-elements-1.js |
| rpnClean | 2581 | 10 | — | 0080-elements-1.js |
| rpnItem | 2592 | 8 | — | 0080-elements-1.js |
| rpnLine | 2601 | 1 | — | 0080-elements-1.js |
| rpnFill | 2603 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2610 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2617 | 1 | — | 0080-elements-1.js |
| rpnSave | 2619 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2620 | 1 | — | 0080-elements-1.js |
| rpnKey | 2624 | 7 | — | 0080-elements-1.js |
| rpnArg | 2634 | 14 | — | 0080-elements-1.js |
| rpnWork | 2651 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2661 | 1 | — | 0080-elements-1.js |
| rpnTake | 2662 | 16 | — | 0080-elements-1.js |
| rpnOp | 2678 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2703 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2714 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2725 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2731 | 7 | — | 0080-elements-1.js |
| rpnShown | 2742 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2755 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2784 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2787 | 6 | — | 0080-elements-1.js |
| progRefresh | 2794 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2799 | 37 | — | 0080-elements-1.js |
| stepArrow | 2839 | 1 | — | 0080-elements-1.js |
| setExpr | 2874 | 5 | — | 0080-elements-1.js |
| nfOpts | 2883 | 1 | — | 0080-elements-1.js |
| tgt | 2887 | 1 | — | 0080-elements-1.js |
| boxed | 2887 | 1 | — | 0080-elements-1.js |
| targetChanged | 2890 | 1 | — | 0080-elements-1.js |
| boxSelected | 2892 | 1 | — | 0080-elements-1.js |
| stepOver | 2894 | 1 | — | 0080-elements-1.js |
| insert | 2895 | 41 | — | 0080-elements-1.js |
| naturalKey | 2941 | 17 | — | 0080-elements-1.js |
| naturalMove | 2960 | 11 | — | 0080-elements-1.js |
| mlOn | 2979 | 1 | — | 0080-elements-1.js |
| mlSetup | 2989 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3020 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3022 | 1 | — | 0080-elements-1.js |
| mlFromField | 3026 | 23 | — | 0080-elements-1.js |
| mlPlain | 3049 | 5 | — | 0080-elements-1.js |
| mlChanged | 3056 | 9 | — | 0080-elements-1.js |
| mlText | 3065 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3066 | 2 | — | 0080-elements-1.js |
| mlWords | 3069 | 5 | — | 0080-elements-1.js |
| mlInsert | 3075 | 15 | — | 0080-elements-1.js |
| mlAction | 3091 | 8 | — | 0080-elements-1.js |
| action | 3099 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3190 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3304 | 14 | — | 0080-elements-1.js |
| autosize | 3318 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3343 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3350 | 15 | — | 0080-elements-1.js |
| revealX | 3365 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3388 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3427 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3428 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3464 | 1 | — | 0086-key-modes.js |
| kmParen | 3466 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3472 | 5 | — | 0086-key-modes.js |
| kmBuild | 3477 | 12 | — | 0086-key-modes.js |
| firstModes | 3498 | 5 | — | 0086-key-modes.js |
| kmTitle | 3511 | 1 | — | 0086-key-modes.js |
| kmChoose | 3512 | 5 | — | 0086-key-modes.js |
| kmSet | 3517 | 5 | — | 0086-key-modes.js |
| kmSync | 3523 | 24 | — | 0086-key-modes.js |
| kmLeave | 3548 | 1 | — | 0086-key-modes.js |
| focusExpr | 3549 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3563 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3583 | 9 | — | 0090-elements-2.js |
| givenRead | 3599 | 61 | — | 0090-elements-2.js |
| stopped | 3661 | 1 | — | 0090-elements-2.js |
| partOnly | 3663 | 14 | — | 0090-elements-2.js |
| leftOver | 3678 | 4 | — | 0090-elements-2.js |
| normalizeField | 3685 | 7 | — | 0090-elements-2.js |
| draftNow | 3697 | 1 | — | 0090-elements-2.js |
| syncTyping | 3738 | 1 | — | 0090-elements-2.js |
| widthsNow | 3743 | 1 | — | 0090-elements-2.js |
| exprChanged | 3746 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3770 | 1 | — | 0090-elements-2.js |
| asRead | 3771 | 1 | — | 0090-elements-2.js |
| treeProblem | 3794 | 30 | — | 0090-elements-2.js |
| isOpen | 3825 | 1 | — | 0090-elements-2.js |
| updateMathView | 3829 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3862 | 9 | — | 0090-elements-2.js |
| mathMarks | 3874 | 9 | — | 0090-elements-2.js |
| naturalSource | 3889 | 8 | — | 0090-elements-2.js |
| revealAt | 3897 | 10 | — | 0090-elements-2.js |
| revealIn | 3908 | 5 | — | 0090-elements-2.js |
| inputNotes | 3959 | 72 | — | 0090-elements-2.js |
| withNotes | 4033 | 10 | — | 0090-elements-2.js |
| previewFor | 4045 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4070 | 9 | — | 0090-elements-2.js |
| previewRefs | 4082 | 9 | — | 0090-elements-2.js |
| stopPreview | 4093 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4094 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4133 | 17 | — | 0090-elements-2.js |
| resultOf | 4152 | 1 | — | 0090-elements-2.js |
| shownText | 4153 | 6 | — | 0090-elements-2.js |
| displayResult | 4159 | 7 | — | 0090-elements-2.js |
| typedAgain | 4170 | 5 | — | 0090-elements-2.js |
| copyResultText | 4175 | 5 | — | 0090-elements-2.js |
| latexOf | 4183 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4217 | 20 | — | 0090-elements-2.js |
| ungroupText | 4239 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4245 | 4 | — | 0090-elements-2.js |
| resultText | 4249 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4260 | 40 | — | 0090-elements-2.js |
| supText | 4313 | 1 | — | 0090-elements-2.js |
| topApprox | 4315 | 13 | — | 0090-elements-2.js |
| answerWords | 4331 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4339 | 1 | — | 0090-elements-2.js |
| solved | 4340 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4343 | 1 | — | 0090-elements-2.js |
| resultLines | 4353 | 7 | — | 0090-elements-2.js |
| hasUnits | 4361 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4369 | 7 | — | 0090-elements-2.js |
| numberNodes | 4379 | 41 | — | 0090-elements-2.js |
| plainInto | 4421 | 14 | — | 0090-elements-2.js |
| groupText | 4441 | 14 | — | 0090-elements-2.js |
| mathWords | 4459 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4523 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4554 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4591 | 13 | — | 0090-elements-2.js |
| showResult | 4605 | 9 | — | 0090-elements-2.js |
| nearFit | 4614 | 12 | — | 0090-elements-2.js |
| showOnly | 4626 | 20 | — | 0090-elements-2.js |
| showReply | 4646 | 1 | — | 0090-elements-2.js |
| fitLines | 4649 | 37 | — | 0090-elements-2.js |
| isMathWord | 4689 | 1 | — | 0090-elements-2.js |
| mathResult | 4692 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4907 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4908 | 6 | — | 0090-elements-2.js |
| argName | 4994 | 8 | — | 0090-elements-2.js |
| argNames | 5002 | 1 | — | 0090-elements-2.js |
| kindText | 5003 | 7 | — | 0090-elements-2.js |
| lineMessage | 5013 | 1 | — | 0090-elements-2.js |
| localMessage | 5014 | 1 | — | 0090-elements-2.js |
| engineMessage | 5015 | 16 | — | 0090-elements-2.js |
| sayable | 5039 | 1 | — | 0090-elements-2.js |
| POLE | 5040 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5041 | 1 | — | 0090-elements-2.js |
| typedCall | 5043 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5047 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5058 | 1 | — | 0100-giac-1.js |
| casKind | 5062 | 4 | — | 0100-giac-1.js |
| lateReply | 5066 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5068 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5081 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5082 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5092 | 7 | — | 0100-giac-1.js |
| casHint | 5100 | 13 | — | 0100-giac-1.js |
| casLoad | 5116 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5120 | 9 | — | 0100-giac-1.js |
| casFailText | 5131 | 1 | — | 0100-giac-1.js |
| casPlain | 5138 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5139 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5144 | 6 | — | 0100-giac-1.js |
| casChecks | 5153 | 1 | — | 0100-giac-1.js |
| casSame | 5154 | 1 | — | 0100-giac-1.js |
| casClose | 5154 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5155 | 1 | — | 0100-giac-1.js |
| casCheck | 5155 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5162 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5192 | 21 | — | 0100-giac-1.js |
| casAngled | 5218 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5224 | 16 | — | 0100-giac-1.js |
| casSigned | 5243 | 9 | — | 0100-giac-1.js |
| casTry | 5253 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5401 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5424 | 65 | — | 0100-giac-1.js |
| whyNone | 5490 | 6 | — | 0100-giac-1.js |
| topArgs | 5497 | 10 | — | 0100-giac-1.js |
| orderNote | 5509 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5512 | 1 | — | 0100-giac-1.js |
| engineForm | 5513 | 1 | — | 0100-giac-1.js |
| exactAgain | 5524 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5535 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5573 | 15 | — | 0100-giac-1.js |
| quantityName | 5588 | 1 | — | 0100-giac-1.js |
| dimText | 5590 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5602 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5612 | 11 | — | 0100-giac-1.js |
| targetOf | 5624 | 19 | — | 0100-giac-1.js |
| dimSum | 5644 | 1 | — | 0100-giac-1.js |
| powersOf | 5645 | 1 | — | 0100-giac-1.js |
| sourceOf | 5647 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5666 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5667 | 1 | — | 0100-giac-1.js |
| otherKind | 5668 | 1 | — | 0100-giac-1.js |
| nearKind | 5671 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5729 | 25 | — | 0100-giac-1.js |
| showPreview | 5762 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5772 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5773 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5774 | 39 | — | 0100-giac-1.js |
| inchHint | 5816 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5830 | 1 | — | 0100-giac-1.js |
| symbolNote | 5833 | 21 | — | 0100-giac-1.js |
| inNote | 5855 | 4 | — | 0100-giac-1.js |
| inchNote | 5859 | 10 | — | 0100-giac-1.js |
| cutMessage | 5870 | 6 | — | 0100-giac-1.js |
| STARTING | 5877 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5892 | 1 | — | 0100-giac-1.js |
| fieldStep | 5893 | 1 | — | 0100-giac-1.js |
| later | 5894 | 1 | — | 0100-giac-1.js |
| waits | 5895 | 1 | — | 0100-giac-1.js |
| commit | 5916 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5935 | 5 | — | 0100-giac-1.js |
| unanswered | 5942 | 7 | — | 0100-giac-1.js |
| exactCame | 5952 | 3 | — | 0100-giac-1.js |
| commitWork | 5955 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6240 | 1 | — | 0100-giac-1.js |
| keptStale | 6241 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6245 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6249 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6260 | 11 | — | 0100-giac-1.js |
| keepLine | 6271 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6312 | 20 | — | 0100-giac-1.js |
| releaseKept | 6334 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6367 | 1 | — | 0100-giac-1.js |
| keptCut | 6374 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6425 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6450 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6483 | 16 | — | 0100-giac-1.js |
| definitionKept | 6501 | 23 | — | 0100-giac-1.js |
| definitionMade | 6524 | 11 | — | 0100-giac-1.js |
| setInput | 6535 | 13 | — | 0100-giac-1.js |
| hasAns | 6554 | 1 | — | 0110-giac-2.js |
| ansResolved | 6555 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6576 | 7 | — | 0110-giac-2.js |
| announce | 6608 | 7 | — | 0110-giac-2.js |
| formBoxes | 6641 | 1 | — | 0110-giac-2.js |
| cfRow | 6643 | 1 | — | 0110-giac-2.js |
| cfCol | 6644 | 1 | — | 0110-giac-2.js |
| cfOp | 6645 | 1 | — | 0110-giac-2.js |
| cfBig | 6646 | 1 | — | 0110-giac-2.js |
| cfT | 6647 | 1 | — | 0110-giac-2.js |
| cfLbl | 6648 | 1 | — | 0110-giac-2.js |
| textWidth | 6748 | 1 | — | 0110-giac-2.js |
| cfTeX | 6750 | 1 | — | 0110-giac-2.js |
| renderTeX | 6751 | 4 | — | 0110-giac-2.js |
| scanBox | 6759 | 11 | — | 0110-giac-2.js |
| boxText | 6771 | 5 | — | 0110-giac-2.js |
| asUnknown | 6779 | 5 | — | 0110-giac-2.js |
| formUnknown | 6787 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6789 | 9 | — | 0110-giac-2.js |
| formVar | 6799 | 5 | — | 0110-giac-2.js |
| formValue | 6804 | 10 | — | 0110-giac-2.js |
| eqNames | 6815 | 4 | — | 0110-giac-2.js |
| countEq | 6819 | 1 | — | 0110-giac-2.js |
| formProblems | 6821 | 36 | — | 0110-giac-2.js |
| formMissing | 6858 | 9 | — | 0110-giac-2.js |
| openForm | 6868 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6991 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7053 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7077 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7127 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7131 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7166 | 7 | — | 0110-giac-2.js |
| showCellPos | 7173 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7178 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7207 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7217 | 1 | — | 0110-giac-2.js |
| buildEquations | 7218 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7252 | 2 | — | 0110-giac-2.js |
| removeEquation | 7254 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7265 | 6 | — | 0110-giac-2.js |
| eqSide | 7272 | 5 | — | 0110-giac-2.js |
| solveExpr | 7277 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7291 | 4 | — | 0110-giac-2.js |
| closeForm | 7295 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7307 | 4 | — | 0110-giac-2.js |
| focusBox | 7314 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7323 | 11 | — | 0110-giac-2.js |
| formEnter | 7337 | 17 | — | 0110-giac-2.js |
| formChanged | 7354 | 68 | — | 0110-giac-2.js |
| revealResult | 7426 | 14 | — | 0110-giac-2.js |
| formInsert | 7441 | 16 | — | 0110-giac-2.js |
| formCalculate | 7457 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7490 | 8 | — | 0110-giac-2.js |
| formRestore | 7498 | 8 | — | 0110-giac-2.js |
| formRemember | 7507 | 19 | — | 0110-giac-2.js |
| keepDraft | 7529 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7534 | 5 | — | 0110-giac-2.js |
| formStep | 7540 | 14 | — | 0110-giac-2.js |
| formClear | 7554 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7565 | 23 | — | 0110-giac-2.js |
| matrixCells | 7589 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7599 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7612 | 8 | — | 0110-giac-2.js |
| tableIn | 7629 | 18 | — | 0110-giac-2.js |
| splitRow | 7647 | 1 | — | 0110-giac-2.js |
| pasteValue | 7663 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7671 | 10 | — | 0110-giac-2.js |
| pastedValues | 7682 | 7 | — | 0110-giac-2.js |
| pastedCells | 7690 | 8 | — | 0110-giac-2.js |
| pasteText | 7700 | 6 | — | 0110-giac-2.js |
| clipApi | 7709 | 1 | — | 0110-giac-2.js |
| clipShow | 7712 | 4 | — | 0110-giac-2.js |
| clipLook | 7716 | 8 | — | 0110-giac-2.js |
| clipPaste | 7724 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7737 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7806 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7815 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7844 | 27 | — | 0110-giac-2.js |
| parseBlock | 7872 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7886 | 21 | — | 0110-giac-2.js |
| formPaste | 7907 | 28 | — | 0110-giac-2.js |
| splitTop | 7937 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7948 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7991 | 9 | — | 0110-giac-2.js |
| hasX | 8006 | 1 | — | 0110-giac-2.js |
| r6 | 8007 | 1 | — | 0110-giac-2.js |
| eqVars | 8008 | 4 | — | 0110-giac-2.js |
| formGraphable | 8012 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8032 | 12 | — | 0110-giac-2.js |
| around | 8044 | 1 | — | 0110-giac-2.js |
| pairText | 8046 | 1 | — | 0110-giac-2.js |
| formGraph | 8047 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8131 | 11 | — | 0120-giac-3.js |
| plotSystem | 8143 | 15 | — | 0120-giac-3.js |
| matrixRows | 8169 | 15 | — | 0120-giac-3.js |
| graphRoute | 8184 | 39 | — | 0120-giac-3.js |
| graphOf | 8223 | 23 | — | 0120-giac-3.js |
| graphLabel | 8247 | 2 | — | 0120-giac-3.js |
| plottable | 8254 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8266 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8283 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8290 | 1 | — | 0120-giac-3.js |
| beforeClose | 8292 | 4 | — | 0120-giac-3.js |
| selectBox | 8298 | 17 | — | 0120-giac-3.js |
| firstPart | 8317 | 1 | — | 0120-giac-3.js |
| referenceParts | 8331 | 1 | — | 0120-giac-3.js |
| referenceText | 8332 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8333 | 1 | — | 0120-giac-3.js |
| lineRefs | 8335 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8336 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8363 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8385 | 1 | — | 0120-giac-3.js |
| asValue | 8388 | 1 | — | 0120-giac-3.js |
| refsPut | 8390 | 23 | — | 0120-giac-3.js |
| putAns | 8419 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8430 | 1 | — | 0120-giac-3.js |
| isOwnName | 8441 | 1 | — | 0120-giac-3.js |
| ansApart | 8442 | 1 | — | 0120-giac-3.js |
| ansFixed | 8443 | 12 | — | 0120-giac-3.js |
| ansNot | 8455 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8470 | 1 | — | 0120-giac-3.js |
| hasConstant | 8503 | 4 | — | 0120-giac-3.js |
| madeFunction | 8508 | 1 | — | 0120-giac-3.js |
| rowValue | 8510 | 10 | — | 0120-giac-3.js |
| wrapValue | 8525 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8528 | 7 | — | 0120-giac-3.js |
| roundHowText | 8536 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8542 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8548 | 1 | — | 0120-giac-3.js |
| sureZeros | 8553 | 6 | — | 0120-giac-3.js |
| endsOf | 8560 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8564 | 1 | — | 0120-giac-3.js |
| farFrom | 8566 | 8 | — | 0120-giac-3.js |
| halfUlp | 8575 | 1 | — | 0120-giac-3.js |
| keptValue | 8583 | 11 | — | 0120-giac-3.js |
| applyUnc | 8596 | 1 | — | 0120-giac-3.js |
| settlePM | 8601 | 1 | — | 0120-giac-3.js |
| settleUnc | 8606 | 24 | — | 0120-giac-3.js |
| pmRight | 8647 | 1 | — | 0120-giac-3.js |
| lossKind | 8648 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8663 | 1 | — | 0120-giac-3.js |
| lossFound | 8667 | 18 | — | 0120-giac-3.js |
| settleLoss | 8687 | 35 | — | 0120-giac-3.js |
| lossPreview | 8724 | 6 | — | 0120-giac-3.js |
| decParts | 8732 | 1 | — | 0120-giac-3.js |
| sigDigits | 8734 | 1 | — | 0120-giac-3.js |
| roundSig | 8736 | 1 | — | 0120-giac-3.js |
| decAgree | 8738 | 1 | — | 0120-giac-3.js |
| curPrecision | 8740 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8744 | 1 | — | 0120-giac-3.js |
| ansBack | 8760 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8777 | 1 | — | 0120-giac-3.js |
| bigGet | 8783 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8786 | 1 | — | 0120-giac-3.js |
| bigTried | 8787 | 1 | — | 0120-giac-3.js |
| hpGet | 8788 | 1 | — | 0120-giac-3.js |
| selUnc | 8792 | 5 | — | 0120-giac-3.js |
| lineUsable | 8798 | 1 | — | 0120-giac-3.js |
| refApprox | 8800 | 7 | — | 0120-giac-3.js |
| refineRefs | 8811 | 36 | — | 0120-giac-3.js |
| askExact | 8857 | 8 | — | 0120-giac-3.js |
| askValue | 8865 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8881 | 23 | — | 0120-giac-3.js |
| knowSure | 8906 | 26 | — | 0120-giac-3.js |
| sureRefs | 8933 | 6 | — | 0120-giac-3.js |
| lineAgain | 8944 | 1 | — | 0120-giac-3.js |
| ungrouped | 8945 | 1 | — | 0120-giac-3.js |
| bigExact | 8946 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8987 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8999 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9005 | 4 | — | 0120-giac-3.js |
| insertResult | 9010 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9048 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9057 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9059 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9065 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9066 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9074 | 1 | — | 0120-giac-3.js |
| renderHistory | 9082 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9121 | 6 | — | 0120-giac-3.js |
| drawOlder | 9127 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9144 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9148 | 12 | — | 0120-giac-3.js |
| seenExpr | 9161 | 1 | — | 0120-giac-3.js |
| historyItem | 9163 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9228 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9254 | 16 | — | 0120-giac-3.js |
| oneItems | 9277 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9278 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9279 | 11 | — | 0120-giac-3.js |
| oneLines | 9290 | 19 | — | 0120-giac-3.js |
| edgeFade | 9311 | 6 | — | 0120-giac-3.js |
| fadeSel | 9321 | 1 | — | 0120-giac-3.js |
| fadesIn | 9322 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9335 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9348 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9382 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9404 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9405 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9413 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9448 | 1 | — | 0120-giac-3.js |
| historyMenu | 9449 | 93 | — | 0120-giac-3.js |
| functionOfX | 9544 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9553 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9568 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9627 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9637 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9649 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9664 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9669 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9682 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9684 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9697 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9700 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9721 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9727 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9728 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9735 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9765 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9766 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9770 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9788 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9906 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9954 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10144 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10209 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10244 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10265 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11379 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11393 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11396 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11402 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11403 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11420 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11424 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11425 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11437 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11447 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11509 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11549 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11682 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11719 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11726 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11727 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11739 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11740 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11741 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11742 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11748 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11777 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11784 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11796 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11805 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11821 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11875 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11916 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11925 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11934 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11943 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11953 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11969 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11977 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11983 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11999 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12003 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12015 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12016 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12018 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12021 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12027 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12043 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12044 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12046 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12053 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12074 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12085 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12096 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12119 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12129 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12139 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12146 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12154 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12155 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12204 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12208 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12220 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12274 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12286 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12304 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12305 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12306 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12306 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12306 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12310 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12321 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12322 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12328 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12345 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12352 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12363 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12371 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12399 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12401 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12415 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12430 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12463 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12477 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12484 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12485 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12497 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12502 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12664 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12675 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12693 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12702 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12723 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12729 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12750 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12756 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12766 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12781 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12814 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12819 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12858 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12886 | 4 | — | 0150-a-line-of-the.js |
| layers | 12890 | 18 | — | 0150-a-line-of-the.js |
| panel | 12910 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12955 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13030 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13061 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13078 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13129 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13159 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13186 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13191 | 14 | — | 0160-examples.js |
| runStarter | 13205 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13215 | 1 | — | 0160-examples.js |
| useExample | 13357 | 4 | — | 0160-examples.js |
| openExamples | 13361 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13397 | 8 | — | 0170-catalogs.js |
| readCatalog | 13414 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13483 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13491 | 7 | — | 0170-catalogs.js |
| catName | 13539 | 1 | — | 0170-catalogs.js |
| openCatalog | 13709 | 67 | — | 0170-catalogs.js |
| localName | 13781 | 8 | — | 0170-catalogs.js |
| catalogRow | 13789 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13830 | 6 | — | 0170-catalogs.js |
| argSep | 13838 | 1 | — | 0170-catalogs.js |
| syntaxText | 13839 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13850 | 4 | — | 0170-catalogs.js |
| useItem | 13854 | 5 | — | 0170-catalogs.js |
| unitText | 13897 | 5 | — | 0170-catalogs.js |
| loadSugData | 13902 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13909 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13937 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13953 | 15 | — | 0170-catalogs.js |
| unitsIn | 13970 | 14 | — | 0170-catalogs.js |
| unitNote | 13984 | 1 | — | 0170-catalogs.js |
| conversionChips | 14024 | 13 | — | 0170-catalogs.js |
| nameChips | 14039 | 40 | — | 0170-catalogs.js |
| ownChips | 14080 | 7 | — | 0170-catalogs.js |
| unitCategory | 14088 | 4 | — | 0170-catalogs.js |
| showSuggest | 14092 | 11 | — | 0170-catalogs.js |
| applySuggest | 14104 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14130 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14172 | 62 | — | 0170-catalogs.js |
| argContext | 14240 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14258 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14295 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14329 | 1 | — | 0180-plot.js |
| topParts | 14331 | 12 | — | 0180-plot.js |
| topEquals | 14344 | 9 | — | 0180-plot.js |
| polarText | 14354 | 1 | — | 0180-plot.js |
| lineItems | 14356 | 28 | — | 0180-plot.js |
| equal2dKey | 14388 | 1 | — | 0180-plot.js |
| equal2dFor | 14389 | 9 | — | 0180-plot.js |
| plotItems | 14398 | 7 | — | 0180-plot.js |
| itemDefines | 14408 | 1 | — | 0180-plot.js |
| boxKind | 14423 | 1 | — | 0180-plot.js |
| tRange | 14425 | 1 | — | 0180-plot.js |
| sampleCurve | 14427 | 28 | — | 0180-plot.js |
| marchCells | 14457 | 48 | — | 0180-plot.js |
| gridAxis | 14505 | 1 | — | 0180-plot.js |
| computeImplicit | 14507 | 50 | — | 0180-plot.js |
| implicitWindow | 14558 | 8 | — | 0180-plot.js |
| shownExpr | 14569 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14581 | 1 | — | 0190-sliders.js |
| fkLetters | 14584 | 4 | — | 0190-sliders.js |
| sliderLetters | 14588 | 10 | — | 0190-sliders.js |
| withSliders | 14599 | 4 | — | 0190-sliders.js |
| sliderOf | 14606 | 9 | — | 0190-sliders.js |
| sliderSet | 14615 | 5 | — | 0190-sliders.js |
| sliderValues | 14620 | 5 | — | 0190-sliders.js |
| sliderShown | 14625 | 1 | — | 0190-sliders.js |
| sliderBox | 14628 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14756 | 22 | — | 0190-sliders.js |
| sliderGif | 14780 | 39 | — | 0190-sliders.js |
| frameWithBand | 14820 | 12 | — | 0190-sliders.js |
| closedCurve | 14834 | 6 | — | 0190-sliders.js |
| selfCrossings | 14846 | 35 | — | 0190-sliders.js |
| crossesItself | 14881 | 40 | — | 0190-sliders.js |
| polarCover | 14930 | 42 | — | 0190-sliders.js |
| overlapShare | 14972 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15012 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15043 | 1 | — | 0190-sliders.js |
| curveValue | 15044 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15065 | 23 | — | 0190-sliders.js |
| computeCurves | 15088 | 12 | — | 0190-sliders.js |
| curvesBox | 15101 | 8 | — | 0190-sliders.js |
| drawCurves | 15109 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15129 | 10 | — | 0190-sliders.js |
| openPlot | 15139 | 213 | — | 0190-sliders.js |
| openPlotWith | 15360 | 30 | — | 0190-sliders.js |
| askEngine | 15395 | 4 | — | 0190-sliders.js |
| askNumber | 15404 | 4 | — | 0190-sliders.js |
| askText | 15410 | 1 | — | 0190-sliders.js |
| withoutC | 15414 | 8 | — | 0190-sliders.js |
| applyPending | 15423 | 45 | — | 0190-sliders.js |
| compute | 15482 | 100 | — | 0190-sliders.js |
| autoView | 15582 | 58 | — | 0190-sliders.js |
| ctlRoom | 15641 | 4 | — | 0190-sliders.js |
| withoutRoom | 15646 | 5 | — | 0190-sliders.js |
| gifRoom | 15652 | 5 | — | 0190-sliders.js |
| niceStep | 15657 | 6 | — | 0190-sliders.js |
| fmt | 15664 | 7 | — | 0190-sliders.js |
| gridValues | 15673 | 8 | — | 0190-sliders.js |
| viewOk | 15682 | 4 | — | 0190-sliders.js |
| draw | 15686 | 108 | — | 0190-sliders.js |
| gripX | 15796 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15797 | 28 | — | 0190-sliders.js |
| shortValue | 15827 | 10 | — | 0190-sliders.js |
| zoom | 15837 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15868 | 134 | — | 0190-sliders.js |
| showPoint | 16002 | 22 | — | 0190-sliders.js |
| setItems | 16025 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16057 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16105 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16106 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16111 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16130 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16134 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16135 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16150 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16179 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16193 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16218 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16281 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16289 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16293 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16305 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16319 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16325 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16334 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16360 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16378 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16402 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16414 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16423 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16426 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16436 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16456 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16479 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16489 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16503 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16531 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16537 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16561 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16581 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16604 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16610 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16618 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16640 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16671 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16677 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16687 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16719 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16739 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16741 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16751 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16769 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16777 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16786 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16816 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16828 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16841 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16843 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16848 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16854 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16855 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16857 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16858 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16865 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16875 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16883 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16935 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16956 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16961 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16969 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16984 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17016 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17085 | 65 | — | 0230-area.js |
| syncAreaBox | 17151 | 8 | — | 0230-area.js |
| setAreaOpen | 17161 | 11 | — | 0230-area.js |
| revToggled | 17174 | 11 | — | 0230-area.js |
| revFailed | 17193 | 6 | — | 0230-area.js |
| revLit | 17199 | 1 | — | 0230-area.js |
| revTo3d | 17200 | 25 | — | 0230-area.js |
| revHint | 17227 | 13 | — | 0230-area.js |
| revReady | 17242 | 7 | — | 0230-area.js |
| buildShapes | 17253 | 27 | — | 0230-area.js |
| buildShapes2d | 17280 | 1 | — | 0230-area.js |
| drawShape2d | 17283 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17295 | 23 | — | 0230-area.js |
| areaG | 17318 | 1 | — | 0230-area.js |
| areaTyped | 17322 | 1 | — | 0230-area.js |
| areaPairChanged | 17323 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17395 | 16 | — | 0230-area.js |
| findCrossings | 17415 | 52 | — | 0230-area.js |
| crossingsOver | 17470 | 12 | — | 0230-area.js |
| short | 17483 | 1 | — | 0230-area.js |
| splitRoots | 17485 | 8 | — | 0230-area.js |
| computeArea | 17496 | 12 | — | 0230-area.js |
| areaNotDrawn | 17509 | 10 | — | 0230-area.js |
| areaKey | 17520 | 4 | — | 0230-area.js |
| showAreaMode | 17524 | 7 | — | 0230-area.js |
| setAreaMode | 17531 | 11 | — | 0230-area.js |
| revealArea | 17543 | 9 | — | 0230-area.js |
| computeAreaOnly | 17553 | 95 | — | 0230-area.js |
| seriesY | 17650 | 11 | — | 0230-area.js |
| drawArea | 17661 | 88 | — | 0230-area.js |
| fmtK | 17750 | 5 | — | 0230-area.js |
| revState | 17756 | 4 | — | 0230-area.js |
| revUndoable | 17760 | 12 | — | 0230-area.js |
| revRestore | 17772 | 7 | — | 0230-area.js |
| revOpen | 17780 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17799 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17800 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17802 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17807 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17819 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17822 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17835 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17850 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17899 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17906 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17913 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17924 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17947 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17968 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17982 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17992 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17996 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18051 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18053 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18199 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18226 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18317 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18463 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18495 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18508 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18524 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18525 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18527 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18539 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18552 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18559 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18563 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18574 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18780 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18797 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18963 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18981 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18984 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19008 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19028 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19035 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19060 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19073 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19139 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19252 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19287 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19300 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19330 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19352 | 1 | — | 0260-volume.js |
| shapeTo3d | 19354 | 7 | — | 0260-volume.js |
| buildVolume3d | 19361 | 146 | — | 0260-volume.js |
| volumeAuto | 19509 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19521 | 7 | — | 0260-volume.js |
| drawSphere | 19530 | 26 | — | 0260-volume.js |
| clearVolume | 19557 | 8 | — | 0260-volume.js |
| setVolumeShade | 19567 | 15 | — | 0260-volume.js |
| solidNow | 19590 | 7 | — | 0260-volume.js |
| showSolidValues | 19597 | 17 | — | 0260-volume.js |
| solidRefresh | 19615 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19620 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19627 | 30 | — | 0260-volume.js |
| volumeSetup | 19658 | 10 | — | 0260-volume.js |
| realRegion | 19678 | 10 | — | 0260-volume.js |
| findRealRegion | 19688 | 58 | — | 0260-volume.js |
| signChanges | 19747 | 9 | — | 0260-volume.js |
| polar | 19756 | 1 | — | 0260-volume.js |
| regionExpr | 19759 | 6 | — | 0260-volume.js |
| regionNumeric | 19767 | 10 | — | 0260-volume.js |
| regionDigits | 19778 | 1 | — | 0260-volume.js |
| regionExact | 19784 | 1 | — | 0260-volume.js |
| regionIntegral | 19787 | 8 | — | 0260-volume.js |
| aboutValue | 19796 | 1 | — | 0260-volume.js |
| computeVolume | 19799 | 32 | — | 0260-volume.js |
| encOffer | 19834 | 9 | — | 0260-volume.js |
| computeSurface | 19845 | 71 | — | 0260-volume.js |
| encD | 19939 | 1 | — | 0260-volume.js |
| encGrid | 19941 | 5 | — | 0260-volume.js |
| encParts | 19947 | 22 | — | 0260-volume.js |
| encEdge | 19971 | 14 | — | 0260-volume.js |
| nearSimples | 19986 | 12 | — | 0260-volume.js |
| nearSimple | 19998 | 1 | — | 0260-volume.js |
| shiftSq | 20000 | 1 | — | 0260-volume.js |
| encValues | 20002 | 1 | — | 0260-volume.js |
| encRound | 20004 | 39 | — | 0260-volume.js |
| encRect | 20045 | 33 | — | 0260-volume.js |
| encSum | 20080 | 28 | — | 0260-volume.js |
| encNumeric | 20110 | 6 | — | 0260-volume.js |
| encText | 20117 | 12 | — | 0260-volume.js |
| encExpr | 20131 | 13 | — | 0260-volume.js |
| encIntegral | 20146 | 20 | — | 0260-volume.js |
| encRegion | 20169 | 34 | — | 0260-volume.js |
| computeEnclosed | 20204 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20294 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20295 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20308 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20320 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20341 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20343 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20443 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20516 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20533 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20533 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20535 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20543 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20558 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20566 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20572 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20607 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20617 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20629 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20713 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20719 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20728 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20807 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20809 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20818 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20843 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20874 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20940 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20960 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20973 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20984 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20985 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20991 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21049 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21051 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21052 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21053 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21054 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21091 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21105 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21106 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21112 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21136 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21145 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21180 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21187 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21190 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21197 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21215 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21222 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21250 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21256 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21257 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21447 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21460 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21510 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21518 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21534 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21568 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21586 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21587 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21594 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21600 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21612 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21617 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21632 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21651 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21672 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21722 | 10 | — | 0290-3d-plot-1.js |
| labText | 21733 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21736 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21737 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21748 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21763 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21768 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21787 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21802 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21831 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21833 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21835 | 1 | — | 0290-3d-plot-1.js |
| digits | 21837 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21847 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21851 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21858 | 29 | — | 0290-3d-plot-1.js |
| digText | 21888 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21897 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21899 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21901 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21905 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21917 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21997 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22006 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22022 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22029 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22204 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22231 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22260 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22281 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22293 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22306 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22319 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22377 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22380 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22409 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22487 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22518 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22559 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22604 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22611 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22617 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22626 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22631 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22637 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22638 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22639 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22643 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22644 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22645 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22653 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22705 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22729 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22786 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22816 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22849 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22873 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22880 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22939 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22946 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23157 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23176 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23219 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23222 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23223 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23225 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23229 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23235 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23350 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23399 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23419 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23554 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23567 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23624 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23745 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23910 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23953 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24154 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24175 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24177 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24188 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24207 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24238 | 1 | — | 0310-3d-plot-3.js |
| pp | 24240 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24243 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24250 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24260 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24267 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24305 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24345 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24353 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24360 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24390 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24392 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24399 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24416 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24430 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24505 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24620 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24690 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24719 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24772 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24797 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24856 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24868 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25120 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25124 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25913 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25926 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25947 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25978 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26199 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26201 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26210 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26211 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26215 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26223 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26224 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26230 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26241 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26242 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26255 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26288 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26302 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26322 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26344 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26367 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26387 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26404 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26409 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26415 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26429 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26430 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26455 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26481 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26495 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26520 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26530 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26540 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26567 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27114 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27120 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27124 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27125 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27126 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27132 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27151 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27209 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27213 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27219 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27227 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27240 | 209 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27452 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27509 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27512 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27515 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27516 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27517 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27543 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27550 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27562 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27571 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27591 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27614 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27620 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27624 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27643 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27681 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27725 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27759 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27761 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27762 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27768 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27770 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27782 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27795 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27807 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27818 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27837 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27850 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27872 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27879 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27891 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27896 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27941 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27969 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27984 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28032 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28280 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28305 | 14 | — | 0380-user-definitions.js |
| noteNames | 28320 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28339 | 8 | — | 0380-user-definitions.js |
| noArgument | 28348 | 1 | — | 0380-user-definitions.js |
| savedForm | 28350 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28355 | 30 | — | 0380-user-definitions.js |
| renameDef | 28389 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28400 | 5 | — | 0380-user-definitions.js |
| defsNow | 28450 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28456 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28472 | 1 | — | 0380-user-definitions.js |
| openDefs | 28473 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28628 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28636 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28655 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28690 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28701 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28702 | 5 | — | 0400-history-search-selection.js |
| againFor | 28710 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28717 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28724 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28734 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28738 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28786 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28798 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28819 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28831 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28844 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28857 | 1 | — | 0400-history-search-selection.js |
| selParts | 28861 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28870 | 46 | — | 0400-history-search-selection.js |
| selKey | 28921 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28922 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28946 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 28975 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28983 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29012 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29019 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29033 | 15 | — | 0400-history-search-selection.js |
| putSum | 29049 | 37 | — | 0400-history-search-selection.js |
| selMore | 29086 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29124 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29129 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29141 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29142 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29158 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29167 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29205 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29219 | 7 | — | 0410-memory-keys.js |
| showMemory | 29226 | 12 | — | 0410-memory-keys.js |
| memOp | 29244 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29264 | 1 | — | 0410-memory-keys.js |
| memRecall | 29273 | 3 | — | 0410-memory-keys.js |
| memAdd | 29278 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29352 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29357 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29372 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29390 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29405 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29422 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29427 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29444 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29454 | 5 | — | 0420-what-is-new.js |
| CARDS | 29461 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29472 | 5 | — | 0420-what-is-new.js |
| closeNews | 29479 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29480 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29524 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29547 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29548 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29551 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29562 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29564 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29592 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29598 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29606 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29611 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29620 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29670 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29672 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29688 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29698 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29708 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29716 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29718 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29739 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29761 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29779 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29788 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29805 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29808 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29814 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29823 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29833 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29844 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29869 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29873 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29880 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29901 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29902 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29916 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29922 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29928 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29943 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30047 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30054 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30082 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30088 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30097 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30104 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30111 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30117 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30122 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30127 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30128 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30129 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30138 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30143 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30154 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30161 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30185 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30188 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30202 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30203 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30212 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30243 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30253 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30258 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30261 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30264 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30268 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30279 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30298 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30552 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30569 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30571 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30579 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30583 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30590 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30599 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30606 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30613 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30636 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30637 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30641 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30653 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30667 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30729 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30762 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30849 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30866 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30871 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30877 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30915 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30917 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30919 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30922 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30929 | 1 | — | 0440-everyday-calculations.js |
| grown | 30932 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30937 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31051 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31053 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31093 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31100 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31102 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31103 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31105 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31105 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31107 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31109 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31112 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31116 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31116 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31118 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31119 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31120 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31122 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31124 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31137 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31141 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31142 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31146 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31206 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31214 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31221 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31236 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31300 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31399 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31473 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31524 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31601 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31645 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31655 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31717 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31724 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31726 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31746 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31747 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31748 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31750 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31753 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31754 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31800 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31815 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31819 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31825 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31831 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31878 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31894 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31896 | 5 | — | 0460-statistics-1.js |
| statNum | 31902 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31917 | 5 | — | 0460-statistics-1.js |
| statVal | 31926 | 4 | — | 0460-statistics-1.js |
| statPlain | 31938 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31949 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31961 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31973 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31986 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31993 | 4 | — | 0460-statistics-1.js |
| statMedian | 32003 | 1 | — | 0460-statistics-1.js |
| statSum | 32007 | 5 | — | 0460-statistics-1.js |
| statDevs | 32014 | 4 | — | 0460-statistics-1.js |
| statOne | 32019 | 17 | — | 0460-statistics-1.js |
| allSame | 32039 | 1 | — | 0460-statistics-1.js |
| statLine | 32042 | 17 | — | 0460-statistics-1.js |
| statR2 | 32062 | 9 | — | 0460-statistics-1.js |
| statModels | 32072 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32197 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32211 | 1 | — | 0460-statistics-1.js |
| notePut | 32212 | 1 | — | 0460-statistics-1.js |
| noteSum | 32213 | 1 | — | 0460-statistics-1.js |
| cellPut | 32216 | 1 | — | 0460-statistics-1.js |
| cellSum | 32217 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32218 | 21 | — | 0460-statistics-1.js |
| slipKey | 32267 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32269 | 155 | — | 0460-statistics-1.js |
| importDecode | 32441 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32459 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32480 | 7 | — | 0460-statistics-1.js |
| importParse | 32488 | 33 | — | 0460-statistics-1.js |
| importFailText | 32521 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32535 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32550 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32626 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32650 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32656 | 2 | — | 0460-statistics-1.js |
| noteWord | 32660 | 1 | — | 0460-statistics-1.js |
| noteUses | 32662 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32676 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33389 | 9 | — | 0470-statistics-2.js |
| DISTS | 33399 | 7 | — | 0470-statistics-2.js |
| distCheck | 33408 | 7 | — | 0470-statistics-2.js |
| distPdf | 33416 | 14 | — | 0470-statistics-2.js |
| distMoments | 33451 | 7 | — | 0470-statistics-2.js |
| distRange | 33458 | 8 | — | 0470-statistics-2.js |
| distExpr | 33472 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33487 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33507 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33550 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33578 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33594 | 8 | — | 0470-statistics-2.js |
| tickNum | 33602 | 1 | — | 0470-statistics-2.js |
| binStep | 33606 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33617 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33619 | 1 | — | 0470-statistics-2.js |
| statsNow | 33625 | 1 | — | 0470-statistics-2.js |
| statsWith | 33632 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33644 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33667 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33681 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34437 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34443 | 5 | — | 0470-statistics-2.js |
| unitKind | 34461 | 1 | — | 0470-statistics-2.js |
| convUnits | 34464 | 1 | — | 0470-statistics-2.js |
| unitShort | 34466 | 1 | — | 0470-statistics-2.js |
| unitName | 34468 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34470 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34471 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34473 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34475 | 4 | — | 0470-statistics-2.js |
| plainText | 34485 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34487 | 6 | — | 0470-statistics-2.js |
| currencySign | 34494 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34501 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34507 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34509 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34512 | 1 | — | 0470-statistics-2.js |
| unitParts | 34514 | 13 | — | 0470-statistics-2.js |
| unitWords | 34528 | 1 | — | 0470-statistics-2.js |
| unitFind | 34530 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34552 | 33 | — | 0470-statistics-2.js |
| openConverter | 34587 | 5 | — | 0470-statistics-2.js |
| convertPane | 34599 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34606 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35070 | 7 | — | 0480-tools-1.js |
| toolTexts | 35082 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35095 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35104 | 4 | — | 0480-tools-1.js |
| toolMoment | 35113 | 1 | — | 0480-tools-1.js |
| toolCopy | 35114 | 1 | — | 0480-tools-1.js |
| toolKeep | 35115 | 1 | — | 0480-tools-1.js |
| toolMemo | 35117 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35118 | 1 | — | 0480-tools-1.js |
| itApi | 35119 | 8 | — | 0480-tools-1.js |
| loadCAD | 35128 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35134 | 4 | — | 0480-tools-1.js |
| cadApi | 35138 | 12 | — | 0480-tools-1.js |
| openCAD | 35150 | 4 | — | 0480-tools-1.js |
| pickCad | 35156 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35181 | 8 | — | 0480-tools-1.js |
| cadArrived | 35189 | 26 | — | 0480-tools-1.js |
| loadAR | 35216 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35219 | 4 | — | 0480-tools-1.js |
| arApi | 35225 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35232 | 3 | — | 0480-tools-1.js |
| loadTech | 35238 | 4 | — | 0480-tools-1.js |
| jsonOf | 35242 | 1 | — | 0480-tools-1.js |
| techApi | 35243 | 23 | — | 0480-tools-1.js |
| openTech | 35266 | 3 | — | 0480-tools-1.js |
| openToolLine | 35270 | 1 | — | 0480-tools-1.js |
| itKindOf | 35275 | 17 | — | 0480-tools-1.js |
| itWork | 35292 | 4 | — | 0480-tools-1.js |
| itPreview | 35297 | 8 | — | 0480-tools-1.js |
| itCommit | 35306 | 13 | — | 0480-tools-1.js |
| updateItBand | 35322 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35338 | 3 | — | 0480-tools-1.js |
| useTool | 35341 | 12 | — | 0480-tools-1.js |
| toolRow | 35353 | 5 | — | 0480-tools-1.js |
| openTools | 35359 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35429 | 2 | — | 0480-tools-1.js |
| PV | 35432 | 23 | — | 0480-tools-1.js |
| PHYS | 35457 | 146 | — | 0480-tools-1.js |
| typedSig | 35605 | 8 | — | 0480-tools-1.js |
| sigRound | 35617 | 17 | — | 0480-tools-1.js |
| unitShow | 35635 | 1 | — | 0480-tools-1.js |
| supNum | 35636 | 1 | — | 0480-tools-1.js |
| unitDim | 35639 | 8 | — | 0480-tools-1.js |
| closedExpr | 35650 | 1 | — | 0480-tools-1.js |
| physValue | 35651 | 16 | — | 0480-tools-1.js |
| physParse | 35668 | 6 | — | 0480-tools-1.js |
| physAsk | 35687 | 1 | — | 0480-tools-1.js |
| physGate | 35689 | 25 | — | 0480-tools-1.js |
| physSolve | 35714 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35766 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35963 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35964 | 1 | — | 0480-tools-1.js |
| prRng | 35967 | 5 | — | 0480-tools-1.js |
| prGcd | 35972 | 1 | — | 0480-tools-1.js |
| prQ | 35973 | 1 | — | 0480-tools-1.js |
| prQtext | 35974 | 1 | — | 0480-tools-1.js |
| prPoly | 35977 | 9 | — | 0480-tools-1.js |
| prMake | 35987 | 75 | — | 0480-tools-1.js |
| prSteps | 36063 | 1 | — | 0480-tools-1.js |
| prAsk | 36064 | 6 | — | 0480-tools-1.js |
| prAnswer | 36071 | 8 | — | 0480-tools-1.js |
| prParts | 36080 | 7 | — | 0480-tools-1.js |
| prJudge | 36088 | 23 | — | 0480-tools-1.js |
| prHint | 36112 | 11 | — | 0480-tools-1.js |
| prRedo | 36123 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36124 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36125 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36129 | 2 | — | 0480-tools-1.js |
| prIsIT | 36131 | 1 | — | 0480-tools-1.js |
| prSub | 36132 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36133 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36134 | 76 | — | 0480-tools-1.js |
| prAskIT | 36210 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36236 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36248 | 18 | — | 0480-tools-1.js |
| prHintIT | 36267 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36295 | 32 | — | 0480-tools-1.js |
| itGoName | 36443 | 6 | — | 0490-tools-2.js |
| itGo | 36449 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36454 | 23 | — | 0490-tools-2.js |
| openITIndex | 36477 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36491 | 13 | — | 0490-tools-2.js |
| prPrint | 36504 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36514 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36624 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36708 | 1 | — | 0490-tools-2.js |
| cardOf | 36717 | 1 | — | 0490-tools-2.js |
| levelName | 36718 | 1 | — | 0490-tools-2.js |
| openLearn | 36719 | 31 | — | 0490-tools-2.js |
| cardGraph | 36751 | 37 | — | 0490-tools-2.js |
| cardExample | 36792 | 18 | — | 0490-tools-2.js |
| cardSection | 36810 | 1 | — | 0490-tools-2.js |
| symLearned | 36827 | 1 | — | 0490-tools-2.js |
| symDictInto | 36828 | 25 | — | 0490-tools-2.js |
| symExample | 36857 | 7 | — | 0490-tools-2.js |
| symSlider | 36865 | 28 | — | 0490-tools-2.js |
| openSymCard | 36894 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36921 | 33 | — | 0490-tools-2.js |
| openCard | 36955 | 35 | — | 0490-tools-2.js |
| autoArgs | 36991 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36992 | 27 | — | 0490-tools-2.js |
| keyWhere | 37023 | 8 | — | 0490-tools-2.js |
| howShown | 37031 | 1 | — | 0490-tools-2.js |
| howGo | 37032 | 1 | — | 0490-tools-2.js |
| howRow | 37033 | 9 | — | 0490-tools-2.js |
| cardForLine | 37043 | 24 | — | 0490-tools-2.js |
| cardKeys | 37068 | 1 | — | 0490-tools-2.js |
| cardHow | 37073 | 7 | — | 0490-tools-2.js |
| lsE | 37081 | 1 | — | 0490-tools-2.js |
| lsS | 37082 | 1 | — | 0490-tools-2.js |
| ownText | 37084 | 1 | — | 0490-tools-2.js |
| lessonFill | 37095 | 10 | — | 0490-tools-2.js |
| prHow | 37107 | 1 | — | 0490-tools-2.js |
| unitSheet | 37110 | 10 | — | 0490-tools-2.js |
| newestLine | 37123 | 1 | — | 0490-tools-2.js |
| openToolId | 37124 | 1 | — | 0490-tools-2.js |
| open3dTry | 37126 | 7 | — | 0490-tools-2.js |
| needLine | 37133 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37134 | 36 | — | 0490-tools-2.js |
| openAppCard | 37170 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37189 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37194 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37202 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37212 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37246 | 8 | — | 0500-lists.js |
| openLists | 37254 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37278 | 2 | — | 0510-result-actions.js |
| copyActs | 37280 | 1 | — | 0510-result-actions.js |
| valueSheet | 37281 | 6 | — | 0510-result-actions.js |
| resultSheet | 37295 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37308 | 7 | — | 0510-result-actions.js |
| keepResult | 37323 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37333 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37514 | 24 | — | 0520-settings.js |
| openSettings | 37538 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37747 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37789 | 1 | — | 0520-settings.js |
| updateChips | 37790 | 12 | — | 0520-settings.js |
| fitBar | 37810 | 6 | — | 0520-settings.js |
| fitEntry | 37835 | 33 | — | 0520-settings.js |
| fieldInSight | 37870 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37880 | 10 | — | 0520-settings.js |
| precisionOther | 37891 | 6 | — | 0520-settings.js |
| cycle | 37897 | 7 | — | 0520-settings.js |
| quickNow | 37908 | 1 | — | 0520-settings.js |
| quickSheet | 37909 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37931 | 6 | — | 0520-settings.js |
| saveSettings | 37942 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37960 | 5 | — | 0530-about.js |
| shareApp | 37966 | 6 | — | 0530-about.js |
| sendFeedback | 37974 | 9 | — | 0530-about.js |
| openAbout | 37983 | 53 | — | 0530-about.js |
| loadLicenses | 38037 | 10 | — | 0530-about.js |
| openLicenses | 38047 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38076 | 1 | — | 0540-pro.js |
| proPrompt | 38082 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38119 | 5 | — | 0540-pro.js |
| openTerms | 38127 | 1 | — | 0540-pro.js |
| cautionLine | 38133 | 4 | — | 0540-pro.js |
| joinSentences | 38138 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38143 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38155 | 1 | — | 0540-pro.js |
| PRO_LINE | 38157 | 24 | — | 0540-pro.js |
| PRO_INFO | 38182 | 32 | — | 0540-pro.js |
| proFeatures | 38218 | 7 | — | 0540-pro.js |
| proIco | 38248 | 6 | — | 0540-pro.js |
| freeFeatures | 38255 | 6 | — | 0540-pro.js |
| openPro | 38261 | 7 | — | 0540-pro.js |
| proStrip | 38272 | 18 | — | 0540-pro.js |
| fillPro | 38290 | 78 | — | 0540-pro.js |
| buyPro | 38368 | 4 | — | 0540-pro.js |
| restorePro | 38372 | 5 | — | 0540-pro.js |
| proChanged | 38378 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38394 | 30 | — | 0550-export.js |
| plainNumber | 38429 | 4 | — | 0550-export.js |
| clearHistImport | 38441 | 4 | histImport | 0550-export.js |
| importHistory | 38445 | 6 | histImport | 0550-export.js |
| csvContext | 38466 | 6 | — | 0550-export.js |
| readContext | 38472 | 13 | — | 0550-export.js |
| mapSnapshot | 38485 | 1 | — | 0550-export.js |
| fitFormOk | 38490 | 1 | — | 0550-export.js |
| histArith | 38491 | 1 | — | 0550-export.js |
| histValueOk | 38492 | 1 | — | 0550-export.js |
| saysExact | 38495 | 1 | — | 0550-export.js |
| keptValueOk | 38496 | 1 | — | 0550-export.js |
| histDec | 38504 | 1 | — | 0550-export.js |
| histValueCell | 38523 | 1 | — | 0550-export.js |
| histSolFits | 38526 | 9 | — | 0550-export.js |
| histValueFits | 38538 | 21 | — | 0550-export.js |
| histToolFromFile | 38563 | 15 | — | 0550-export.js |
| exprForm | 38582 | 1 | — | 0550-export.js |
| histKeyExpr | 38583 | 1 | — | 0550-export.js |
| histFromComma | 38585 | 7 | — | 0550-export.js |
| histFromFile | 38596 | 6 | — | 0550-export.js |
| histExprFromFile | 38605 | 4 | — | 0550-export.js |
| histMinute | 38611 | 1 | — | 0550-export.js |
| histFileSame | 38624 | 23 | — | 0550-export.js |
| histAnswerKey | 38650 | 6 | — | 0550-export.js |
| histSameLine | 38659 | 2 | — | 0550-export.js |
| renumberRead | 38665 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38680 | 6 | — | 0550-export.js |
| parseHistoryFile | 38687 | 102 | — | 0550-export.js |
| histCsvKey | 38815 | 1 | — | 0550-export.js |
| readHistoryFile | 38824 | 85 | histPinned | 0550-export.js |
| historyFileText | 38913 | 1 | — | 0550-export.js |
| exportHistory | 38916 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38940 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38945 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38953 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38963 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38969 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38978 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38996 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39026 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39049 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39061 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39072 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39113 | 7 | — | 0570-back-pause.js |
| resetKeys | 39124 | 5 | — | 0570-back-pause.js |
| resetSheet | 39129 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39154 | 12 | — | 0570-back-pause.js |
| undoReady | 39168 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39172 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39174 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39177 | 7 | — | 0570-back-pause.js |
| resetAll | 39184 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39214 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39223 | 23 | — | 0570-back-pause.js |
| defsOf | 39246 | 1 | — | 0570-back-pause.js |
| namesGone | 39248 | 10 | — | 0570-back-pause.js |
| putBackLater | 39261 | 7 | — | 0570-back-pause.js |
| lostSheet | 39270 | 10 | — | 0570-back-pause.js |
| resetUndo | 39280 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39341 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39350 | 4 | — | 0570-back-pause.js |
| plainObj | 39354 | 1 | — | 0570-back-pause.js |
| keptInner | 39356 | 1 | — | 0570-back-pause.js |
| nameOk | 39358 | 1 | — | 0570-back-pause.js |
| textOk | 39359 | 1 | — | 0570-back-pause.js |
| defVarOk | 39360 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39361 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39364 | 2 | — | 0570-back-pause.js |
| backupValue | 39367 | 57 | — | 0570-back-pause.js |
| backupCheck | 39427 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39476 | 4 | — | 0570-back-pause.js |
| utf8Size | 39501 | 10 | — | 0570-back-pause.js |
| megabytes | 39511 | 1 | — | 0570-back-pause.js |
| groupedInt | 39512 | 1 | — | 0570-back-pause.js |
| backupOver | 39514 | 35 | — | 0570-back-pause.js |
| backupData | 39550 | 24 | — | 0570-back-pause.js |
| backupExport | 39574 | 31 | — | 0570-back-pause.js |
| backupSaved | 39606 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39620 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39638 | 13 | — | 0570-back-pause.js |
| backupArrived | 39652 | 7 | — | 0570-back-pause.js |
| backupSheet | 39660 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39690 | 1 | — | 0570-back-pause.js |
| defineEach | 39692 | 13 | — | 0570-back-pause.js |
| backupApply | 39705 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39756 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39757 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39790 | 3 | — | 0580-boot.js |
| activeSkin | 39793 | 1 | — | 0580-boot.js |
| skinFace | 39795 | 6 | — | 0580-boot.js |
| openSettingAt | 39802 | 8 | — | 0580-boot.js |
| openThemes | 39811 | 5 | — | 0580-boot.js |
| closeSkinTip | 39821 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39822 | 21 | skinTip | 0580-boot.js |
| tellBars | 39846 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39856 | 7 | — | 0580-boot.js |
| addKeyHint | 39864 | 4 | — | 0580-boot.js |
| syncKeyHints | 39868 | 6 | — | 0580-boot.js |
| fitKeyHints | 39876 | 13 | — | 0580-boot.js |
| applyTheme | 39890 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39921 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39946 | 18 | — | 0580-boot.js |
| chooseLanguage | 39967 | 5 | — | 0580-boot.js |
| langAutoLabel | 39973 | 5 | — | 0580-boot.js |
| langAutoNote | 39978 | 1 | — | 0580-boot.js |
| setLanguage | 39979 | 27 | — | 0580-boot.js |
| laterScript | 40035 | 23 | — | 0580-boot.js |
| holdTaps | 40060 | 18 | — | 0580-boot.js |
| readKatex | 40079 | 19 | — | 0580-boot.js |
| wordsMoved | 40102 | 7 | — | 0580-boot.js |
| afterStart | 40109 | 1 | — | 0580-boot.js |
| boot | 40110 | 38 | — | 0580-boot.js |
| startEngine | 40150 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40152 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40199 | 7 | — | 0580-boot.js |
