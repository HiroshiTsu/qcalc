# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,190、ページの関数の一番上の関数 1,845、共有の変数（let）120。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25114 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33639 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32634 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26555 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5952 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34564 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30256 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24858 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28022 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15138 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27228 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37496 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18564 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 23943 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9951 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21247 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35724 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22936 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22019 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18787 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12496 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23735 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32227 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28463 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19351 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35415 | 146 | tools | 0480-tools-1.js |
| revShells | 18043 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18307 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5250 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15858 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12666 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2882 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1923 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1744 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11692 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1930 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2440 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28644 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9078 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28787 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32506 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1927 | 63 | 2 | keepLine, releaseKept |
| histSel | 1904 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1932 | 8 | 2 | liveCell, liveCellOff |
| page | 2208 | 8 | 2 | setPage, settingsChanged |
| sugData | 13869 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1906 | 5 | 2 | memAdd, memOp |
| backupTip | 39713 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1904 | 4 | 2 | closeNews, showNews |
| fromBand | 1933 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5874 | 4 | 2 | commit, commitWork |
| stopping | 5874 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39778 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1932 | 2 | 2 | liveCell, liveCellOff |
| refitT | 932 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1018 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3692 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5874 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13179 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13869 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38396 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39018 | 1 | 2 | fileSaved, saveText |
| S | 981 | 80 | 1 | openSettings |
| NF | 1050 | 46 | 1 | applyNumFmt |
| commaMode | 1050 | 32 | 1 | applyNumFmt |
| engineReady | 3692 | 13 | 1 | tryEngine |
| ansNos | 1762 | 10 | 1 | setAnsNos |
| PRO | 1302 | 6 | 1 | proChanged |
| dualKeys | 2440 | 6 | 1 | applyDualKeys |
| rpnKeys | 2395 | 5 | 1 | buildKeypad |
| digitsSeen | 29665 | 4 | 1 | digitsMark |
| histQuery | 1904 | 3 | 1 | closeHistSearch |
| histReveal | 1936 | 3 | 1 | revealHistLine |
| histTouching | 1946 | 3 | 1 | histTouchEnd |
| pinch | 2057 | 3 | 1 | bindPinch |
| engineName | 37908 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2554 | 2 | 1 | progBand |
| rpnEl | 2754 | 2 | 1 | rpnPaint |
| previewTimer | 3692 | 2 | 1 | exprChanged |
| busyTimer | 5874 | 2 | 1 | commitWork |
| flashTimer | 6245 | 2 | 1 | flashRecorded |
| iRad | 16273 | 2 | 1 | computeCurveSolid |
| engineError | 37908 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 932 | 1 | 1 | applyTextSize |
| tapRef | 1930 | 1 | 1 | insertResult |
| liveRes | 1931 | 1 | 1 | showPreview |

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
| autosize | 3318 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3340 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3347 | 15 | — | 0080-elements-1.js |
| revealX | 3362 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3385 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3424 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3425 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3461 | 1 | — | 0086-key-modes.js |
| kmParen | 3463 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3469 | 5 | — | 0086-key-modes.js |
| kmBuild | 3474 | 12 | — | 0086-key-modes.js |
| firstModes | 3495 | 5 | — | 0086-key-modes.js |
| kmTitle | 3508 | 1 | — | 0086-key-modes.js |
| kmChoose | 3509 | 5 | — | 0086-key-modes.js |
| kmSet | 3514 | 5 | — | 0086-key-modes.js |
| kmSync | 3520 | 24 | — | 0086-key-modes.js |
| kmLeave | 3545 | 1 | — | 0086-key-modes.js |
| focusExpr | 3546 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3560 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3580 | 9 | — | 0090-elements-2.js |
| givenRead | 3596 | 61 | — | 0090-elements-2.js |
| stopped | 3658 | 1 | — | 0090-elements-2.js |
| partOnly | 3660 | 14 | — | 0090-elements-2.js |
| leftOver | 3675 | 4 | — | 0090-elements-2.js |
| normalizeField | 3682 | 7 | — | 0090-elements-2.js |
| draftNow | 3694 | 1 | — | 0090-elements-2.js |
| syncTyping | 3735 | 1 | — | 0090-elements-2.js |
| widthsNow | 3740 | 1 | — | 0090-elements-2.js |
| exprChanged | 3743 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3767 | 1 | — | 0090-elements-2.js |
| asRead | 3768 | 1 | — | 0090-elements-2.js |
| treeProblem | 3791 | 30 | — | 0090-elements-2.js |
| isOpen | 3822 | 1 | — | 0090-elements-2.js |
| updateMathView | 3826 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3859 | 9 | — | 0090-elements-2.js |
| mathMarks | 3871 | 9 | — | 0090-elements-2.js |
| naturalSource | 3886 | 8 | — | 0090-elements-2.js |
| revealAt | 3894 | 10 | — | 0090-elements-2.js |
| revealIn | 3905 | 5 | — | 0090-elements-2.js |
| inputNotes | 3956 | 72 | — | 0090-elements-2.js |
| withNotes | 4030 | 10 | — | 0090-elements-2.js |
| previewFor | 4042 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4067 | 9 | — | 0090-elements-2.js |
| previewRefs | 4079 | 9 | — | 0090-elements-2.js |
| stopPreview | 4090 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4091 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4130 | 17 | — | 0090-elements-2.js |
| resultOf | 4149 | 1 | — | 0090-elements-2.js |
| shownText | 4150 | 6 | — | 0090-elements-2.js |
| displayResult | 4156 | 7 | — | 0090-elements-2.js |
| typedAgain | 4167 | 5 | — | 0090-elements-2.js |
| copyResultText | 4172 | 5 | — | 0090-elements-2.js |
| latexOf | 4180 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4214 | 20 | — | 0090-elements-2.js |
| ungroupText | 4236 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4242 | 4 | — | 0090-elements-2.js |
| resultText | 4246 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4257 | 40 | — | 0090-elements-2.js |
| supText | 4310 | 1 | — | 0090-elements-2.js |
| topApprox | 4312 | 13 | — | 0090-elements-2.js |
| answerWords | 4328 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4336 | 1 | — | 0090-elements-2.js |
| solved | 4337 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4340 | 1 | — | 0090-elements-2.js |
| resultLines | 4350 | 7 | — | 0090-elements-2.js |
| hasUnits | 4358 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4366 | 7 | — | 0090-elements-2.js |
| numberNodes | 4376 | 41 | — | 0090-elements-2.js |
| plainInto | 4418 | 14 | — | 0090-elements-2.js |
| groupText | 4438 | 14 | — | 0090-elements-2.js |
| mathWords | 4456 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4520 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4551 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4588 | 13 | — | 0090-elements-2.js |
| showResult | 4602 | 9 | — | 0090-elements-2.js |
| nearFit | 4611 | 12 | — | 0090-elements-2.js |
| showOnly | 4623 | 20 | — | 0090-elements-2.js |
| showReply | 4643 | 1 | — | 0090-elements-2.js |
| fitLines | 4646 | 37 | — | 0090-elements-2.js |
| isMathWord | 4686 | 1 | — | 0090-elements-2.js |
| mathResult | 4689 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4904 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4905 | 6 | — | 0090-elements-2.js |
| argName | 4991 | 8 | — | 0090-elements-2.js |
| argNames | 4999 | 1 | — | 0090-elements-2.js |
| kindText | 5000 | 7 | — | 0090-elements-2.js |
| lineMessage | 5010 | 1 | — | 0090-elements-2.js |
| localMessage | 5011 | 1 | — | 0090-elements-2.js |
| engineMessage | 5012 | 16 | — | 0090-elements-2.js |
| sayable | 5036 | 1 | — | 0090-elements-2.js |
| POLE | 5037 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5038 | 1 | — | 0090-elements-2.js |
| typedCall | 5040 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5044 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5055 | 1 | — | 0100-giac-1.js |
| casKind | 5059 | 4 | — | 0100-giac-1.js |
| lateReply | 5063 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5065 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5078 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5079 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5089 | 7 | — | 0100-giac-1.js |
| casHint | 5097 | 13 | — | 0100-giac-1.js |
| casLoad | 5113 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5117 | 9 | — | 0100-giac-1.js |
| casFailText | 5128 | 1 | — | 0100-giac-1.js |
| casPlain | 5135 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5136 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5141 | 6 | — | 0100-giac-1.js |
| casChecks | 5150 | 1 | — | 0100-giac-1.js |
| casSame | 5151 | 1 | — | 0100-giac-1.js |
| casClose | 5151 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5152 | 1 | — | 0100-giac-1.js |
| casCheck | 5152 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5159 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5189 | 21 | — | 0100-giac-1.js |
| casAngled | 5215 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5221 | 16 | — | 0100-giac-1.js |
| casSigned | 5240 | 9 | — | 0100-giac-1.js |
| casTry | 5250 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5398 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5421 | 65 | — | 0100-giac-1.js |
| whyNone | 5487 | 6 | — | 0100-giac-1.js |
| topArgs | 5494 | 10 | — | 0100-giac-1.js |
| orderNote | 5506 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5509 | 1 | — | 0100-giac-1.js |
| engineForm | 5510 | 1 | — | 0100-giac-1.js |
| exactAgain | 5521 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5532 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5570 | 15 | — | 0100-giac-1.js |
| quantityName | 5585 | 1 | — | 0100-giac-1.js |
| dimText | 5587 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5599 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5609 | 11 | — | 0100-giac-1.js |
| targetOf | 5621 | 19 | — | 0100-giac-1.js |
| dimSum | 5641 | 1 | — | 0100-giac-1.js |
| powersOf | 5642 | 1 | — | 0100-giac-1.js |
| sourceOf | 5644 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5663 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5664 | 1 | — | 0100-giac-1.js |
| otherKind | 5665 | 1 | — | 0100-giac-1.js |
| nearKind | 5668 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5726 | 25 | — | 0100-giac-1.js |
| showPreview | 5759 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5769 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5770 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5771 | 39 | — | 0100-giac-1.js |
| inchHint | 5813 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5827 | 1 | — | 0100-giac-1.js |
| symbolNote | 5830 | 21 | — | 0100-giac-1.js |
| inNote | 5852 | 4 | — | 0100-giac-1.js |
| inchNote | 5856 | 10 | — | 0100-giac-1.js |
| cutMessage | 5867 | 6 | — | 0100-giac-1.js |
| STARTING | 5874 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5889 | 1 | — | 0100-giac-1.js |
| fieldStep | 5890 | 1 | — | 0100-giac-1.js |
| later | 5891 | 1 | — | 0100-giac-1.js |
| waits | 5892 | 1 | — | 0100-giac-1.js |
| commit | 5913 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5932 | 5 | — | 0100-giac-1.js |
| unanswered | 5939 | 7 | — | 0100-giac-1.js |
| exactCame | 5949 | 3 | — | 0100-giac-1.js |
| commitWork | 5952 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6237 | 1 | — | 0100-giac-1.js |
| keptStale | 6238 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6242 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6246 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6257 | 11 | — | 0100-giac-1.js |
| keepLine | 6268 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6309 | 20 | — | 0100-giac-1.js |
| releaseKept | 6331 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6364 | 1 | — | 0100-giac-1.js |
| keptCut | 6371 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6422 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6447 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6480 | 16 | — | 0100-giac-1.js |
| definitionKept | 6498 | 23 | — | 0100-giac-1.js |
| definitionMade | 6521 | 11 | — | 0100-giac-1.js |
| setInput | 6532 | 13 | — | 0100-giac-1.js |
| hasAns | 6551 | 1 | — | 0110-giac-2.js |
| ansResolved | 6552 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6573 | 7 | — | 0110-giac-2.js |
| announce | 6605 | 7 | — | 0110-giac-2.js |
| formBoxes | 6638 | 1 | — | 0110-giac-2.js |
| cfRow | 6640 | 1 | — | 0110-giac-2.js |
| cfCol | 6641 | 1 | — | 0110-giac-2.js |
| cfOp | 6642 | 1 | — | 0110-giac-2.js |
| cfBig | 6643 | 1 | — | 0110-giac-2.js |
| cfT | 6644 | 1 | — | 0110-giac-2.js |
| cfLbl | 6645 | 1 | — | 0110-giac-2.js |
| textWidth | 6745 | 1 | — | 0110-giac-2.js |
| cfTeX | 6747 | 1 | — | 0110-giac-2.js |
| renderTeX | 6748 | 4 | — | 0110-giac-2.js |
| scanBox | 6756 | 11 | — | 0110-giac-2.js |
| boxText | 6768 | 5 | — | 0110-giac-2.js |
| asUnknown | 6776 | 5 | — | 0110-giac-2.js |
| formUnknown | 6784 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6786 | 9 | — | 0110-giac-2.js |
| formVar | 6796 | 5 | — | 0110-giac-2.js |
| formValue | 6801 | 10 | — | 0110-giac-2.js |
| eqNames | 6812 | 4 | — | 0110-giac-2.js |
| countEq | 6816 | 1 | — | 0110-giac-2.js |
| formProblems | 6818 | 36 | — | 0110-giac-2.js |
| formMissing | 6855 | 9 | — | 0110-giac-2.js |
| openForm | 6865 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6988 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7050 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7074 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7124 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7128 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7163 | 7 | — | 0110-giac-2.js |
| showCellPos | 7170 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7175 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7204 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7214 | 1 | — | 0110-giac-2.js |
| buildEquations | 7215 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7249 | 2 | — | 0110-giac-2.js |
| removeEquation | 7251 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7262 | 6 | — | 0110-giac-2.js |
| eqSide | 7269 | 5 | — | 0110-giac-2.js |
| solveExpr | 7274 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7288 | 4 | — | 0110-giac-2.js |
| closeForm | 7292 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7304 | 4 | — | 0110-giac-2.js |
| focusBox | 7311 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7320 | 11 | — | 0110-giac-2.js |
| formEnter | 7334 | 17 | — | 0110-giac-2.js |
| formChanged | 7351 | 68 | — | 0110-giac-2.js |
| revealResult | 7423 | 14 | — | 0110-giac-2.js |
| formInsert | 7438 | 16 | — | 0110-giac-2.js |
| formCalculate | 7454 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7487 | 8 | — | 0110-giac-2.js |
| formRestore | 7495 | 8 | — | 0110-giac-2.js |
| formRemember | 7504 | 19 | — | 0110-giac-2.js |
| keepDraft | 7526 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7531 | 5 | — | 0110-giac-2.js |
| formStep | 7537 | 14 | — | 0110-giac-2.js |
| formClear | 7551 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7562 | 23 | — | 0110-giac-2.js |
| matrixCells | 7586 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7596 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7609 | 8 | — | 0110-giac-2.js |
| tableIn | 7626 | 18 | — | 0110-giac-2.js |
| splitRow | 7644 | 1 | — | 0110-giac-2.js |
| pasteValue | 7660 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7668 | 10 | — | 0110-giac-2.js |
| pastedValues | 7679 | 7 | — | 0110-giac-2.js |
| pastedCells | 7687 | 8 | — | 0110-giac-2.js |
| pasteText | 7697 | 6 | — | 0110-giac-2.js |
| clipApi | 7706 | 1 | — | 0110-giac-2.js |
| clipShow | 7709 | 4 | — | 0110-giac-2.js |
| clipLook | 7713 | 8 | — | 0110-giac-2.js |
| clipPaste | 7721 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7734 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7803 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7812 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7841 | 27 | — | 0110-giac-2.js |
| parseBlock | 7869 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7883 | 21 | — | 0110-giac-2.js |
| formPaste | 7904 | 28 | — | 0110-giac-2.js |
| splitTop | 7934 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7945 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7988 | 9 | — | 0110-giac-2.js |
| hasX | 8003 | 1 | — | 0110-giac-2.js |
| r6 | 8004 | 1 | — | 0110-giac-2.js |
| eqVars | 8005 | 4 | — | 0110-giac-2.js |
| formGraphable | 8009 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8029 | 12 | — | 0110-giac-2.js |
| around | 8041 | 1 | — | 0110-giac-2.js |
| pairText | 8043 | 1 | — | 0110-giac-2.js |
| formGraph | 8044 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8128 | 11 | — | 0120-giac-3.js |
| plotSystem | 8140 | 15 | — | 0120-giac-3.js |
| matrixRows | 8166 | 15 | — | 0120-giac-3.js |
| graphRoute | 8181 | 39 | — | 0120-giac-3.js |
| graphOf | 8220 | 23 | — | 0120-giac-3.js |
| graphLabel | 8244 | 2 | — | 0120-giac-3.js |
| plottable | 8251 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8263 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8280 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8287 | 1 | — | 0120-giac-3.js |
| beforeClose | 8289 | 4 | — | 0120-giac-3.js |
| selectBox | 8295 | 17 | — | 0120-giac-3.js |
| firstPart | 8314 | 1 | — | 0120-giac-3.js |
| referenceParts | 8328 | 1 | — | 0120-giac-3.js |
| referenceText | 8329 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8330 | 1 | — | 0120-giac-3.js |
| lineRefs | 8332 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8333 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8360 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8382 | 1 | — | 0120-giac-3.js |
| asValue | 8385 | 1 | — | 0120-giac-3.js |
| refsPut | 8387 | 23 | — | 0120-giac-3.js |
| putAns | 8416 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8427 | 1 | — | 0120-giac-3.js |
| isOwnName | 8438 | 1 | — | 0120-giac-3.js |
| ansApart | 8439 | 1 | — | 0120-giac-3.js |
| ansFixed | 8440 | 12 | — | 0120-giac-3.js |
| ansNot | 8452 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8467 | 1 | — | 0120-giac-3.js |
| hasConstant | 8500 | 4 | — | 0120-giac-3.js |
| madeFunction | 8505 | 1 | — | 0120-giac-3.js |
| rowValue | 8507 | 10 | — | 0120-giac-3.js |
| wrapValue | 8522 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8525 | 7 | — | 0120-giac-3.js |
| roundHowText | 8533 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8539 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8545 | 1 | — | 0120-giac-3.js |
| sureZeros | 8550 | 6 | — | 0120-giac-3.js |
| endsOf | 8557 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8561 | 1 | — | 0120-giac-3.js |
| farFrom | 8563 | 8 | — | 0120-giac-3.js |
| halfUlp | 8572 | 1 | — | 0120-giac-3.js |
| keptValue | 8580 | 11 | — | 0120-giac-3.js |
| applyUnc | 8593 | 1 | — | 0120-giac-3.js |
| settlePM | 8598 | 1 | — | 0120-giac-3.js |
| settleUnc | 8603 | 24 | — | 0120-giac-3.js |
| pmRight | 8644 | 1 | — | 0120-giac-3.js |
| lossKind | 8645 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8660 | 1 | — | 0120-giac-3.js |
| lossFound | 8664 | 18 | — | 0120-giac-3.js |
| settleLoss | 8684 | 35 | — | 0120-giac-3.js |
| lossPreview | 8721 | 6 | — | 0120-giac-3.js |
| decParts | 8729 | 1 | — | 0120-giac-3.js |
| sigDigits | 8731 | 1 | — | 0120-giac-3.js |
| roundSig | 8733 | 1 | — | 0120-giac-3.js |
| decAgree | 8735 | 1 | — | 0120-giac-3.js |
| curPrecision | 8737 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8741 | 1 | — | 0120-giac-3.js |
| ansBack | 8757 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8774 | 1 | — | 0120-giac-3.js |
| bigGet | 8780 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8783 | 1 | — | 0120-giac-3.js |
| bigTried | 8784 | 1 | — | 0120-giac-3.js |
| hpGet | 8785 | 1 | — | 0120-giac-3.js |
| selUnc | 8789 | 5 | — | 0120-giac-3.js |
| lineUsable | 8795 | 1 | — | 0120-giac-3.js |
| refApprox | 8797 | 7 | — | 0120-giac-3.js |
| refineRefs | 8808 | 36 | — | 0120-giac-3.js |
| askExact | 8854 | 8 | — | 0120-giac-3.js |
| askValue | 8862 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8878 | 23 | — | 0120-giac-3.js |
| knowSure | 8903 | 26 | — | 0120-giac-3.js |
| sureRefs | 8930 | 6 | — | 0120-giac-3.js |
| lineAgain | 8941 | 1 | — | 0120-giac-3.js |
| ungrouped | 8942 | 1 | — | 0120-giac-3.js |
| bigExact | 8943 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8984 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8996 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9002 | 4 | — | 0120-giac-3.js |
| insertResult | 9007 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9045 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9054 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9056 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9062 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9063 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9071 | 1 | — | 0120-giac-3.js |
| renderHistory | 9079 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9118 | 6 | — | 0120-giac-3.js |
| drawOlder | 9124 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9141 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9145 | 12 | — | 0120-giac-3.js |
| seenExpr | 9158 | 1 | — | 0120-giac-3.js |
| historyItem | 9160 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9225 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9251 | 16 | — | 0120-giac-3.js |
| oneItems | 9274 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9275 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9276 | 11 | — | 0120-giac-3.js |
| oneLines | 9287 | 19 | — | 0120-giac-3.js |
| edgeFade | 9308 | 6 | — | 0120-giac-3.js |
| fadeSel | 9318 | 1 | — | 0120-giac-3.js |
| fadesIn | 9319 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9332 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9345 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9379 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9401 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9402 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9410 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9445 | 1 | — | 0120-giac-3.js |
| historyMenu | 9446 | 93 | — | 0120-giac-3.js |
| functionOfX | 9541 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9550 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9565 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9624 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9634 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9646 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9661 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9666 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9679 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9681 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9694 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9697 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9718 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9724 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9725 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9732 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9762 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9763 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9767 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9785 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9903 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9951 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10140 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10203 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10238 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10259 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11373 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11387 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11390 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11396 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11397 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11414 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11419 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11431 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11441 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11503 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11543 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11676 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11713 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11720 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11721 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11733 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11734 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11735 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11736 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11742 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11771 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11778 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11790 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11799 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11815 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11869 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11910 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11919 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11928 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11937 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11947 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11963 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11971 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11977 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11993 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11997 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12009 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12010 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12012 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12015 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12021 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12037 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12038 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12040 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12047 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12068 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12079 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12090 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12113 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12123 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12133 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12140 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12148 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12149 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12198 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12202 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12214 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12268 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12280 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12298 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12299 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12300 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12300 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12300 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12304 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12315 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12316 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12322 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12339 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12346 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12357 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12365 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12393 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12395 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12409 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12424 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12457 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12471 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12478 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12479 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12491 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12496 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12658 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12669 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12687 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12696 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12717 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12723 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12744 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12750 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12760 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12775 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12808 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12813 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12852 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12880 | 4 | — | 0150-a-line-of-the.js |
| layers | 12884 | 18 | — | 0150-a-line-of-the.js |
| panel | 12904 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12949 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13024 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13055 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13072 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13123 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13153 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13180 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13185 | 14 | — | 0160-examples.js |
| runStarter | 13199 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13209 | 1 | — | 0160-examples.js |
| useExample | 13351 | 4 | — | 0160-examples.js |
| openExamples | 13355 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13391 | 8 | — | 0170-catalogs.js |
| readCatalog | 13413 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13482 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13490 | 7 | — | 0170-catalogs.js |
| catName | 13538 | 1 | — | 0170-catalogs.js |
| openCatalog | 13708 | 67 | — | 0170-catalogs.js |
| localName | 13780 | 8 | — | 0170-catalogs.js |
| catalogRow | 13788 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13829 | 6 | — | 0170-catalogs.js |
| argSep | 13837 | 1 | — | 0170-catalogs.js |
| syntaxText | 13838 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13849 | 4 | — | 0170-catalogs.js |
| useItem | 13853 | 5 | — | 0170-catalogs.js |
| unitText | 13896 | 5 | — | 0170-catalogs.js |
| loadSugData | 13901 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13908 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13936 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13952 | 15 | — | 0170-catalogs.js |
| unitsIn | 13969 | 14 | — | 0170-catalogs.js |
| unitNote | 13983 | 1 | — | 0170-catalogs.js |
| conversionChips | 14023 | 13 | — | 0170-catalogs.js |
| nameChips | 14038 | 40 | — | 0170-catalogs.js |
| ownChips | 14079 | 7 | — | 0170-catalogs.js |
| unitCategory | 14087 | 4 | — | 0170-catalogs.js |
| showSuggest | 14091 | 11 | — | 0170-catalogs.js |
| applySuggest | 14103 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14129 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14171 | 62 | — | 0170-catalogs.js |
| argContext | 14239 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14257 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14294 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14328 | 1 | — | 0180-plot.js |
| topParts | 14330 | 12 | — | 0180-plot.js |
| topEquals | 14343 | 9 | — | 0180-plot.js |
| polarText | 14353 | 1 | — | 0180-plot.js |
| lineItems | 14355 | 28 | — | 0180-plot.js |
| equal2dKey | 14387 | 1 | — | 0180-plot.js |
| equal2dFor | 14388 | 9 | — | 0180-plot.js |
| plotItems | 14397 | 7 | — | 0180-plot.js |
| itemDefines | 14407 | 1 | — | 0180-plot.js |
| boxKind | 14422 | 1 | — | 0180-plot.js |
| tRange | 14424 | 1 | — | 0180-plot.js |
| sampleCurve | 14426 | 28 | — | 0180-plot.js |
| marchCells | 14456 | 48 | — | 0180-plot.js |
| gridAxis | 14504 | 1 | — | 0180-plot.js |
| computeImplicit | 14506 | 50 | — | 0180-plot.js |
| implicitWindow | 14557 | 8 | — | 0180-plot.js |
| shownExpr | 14568 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14580 | 1 | — | 0190-sliders.js |
| fkLetters | 14583 | 4 | — | 0190-sliders.js |
| sliderLetters | 14587 | 10 | — | 0190-sliders.js |
| withSliders | 14598 | 4 | — | 0190-sliders.js |
| sliderOf | 14605 | 9 | — | 0190-sliders.js |
| sliderSet | 14614 | 5 | — | 0190-sliders.js |
| sliderValues | 14619 | 5 | — | 0190-sliders.js |
| sliderShown | 14624 | 1 | — | 0190-sliders.js |
| sliderBox | 14627 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14755 | 22 | — | 0190-sliders.js |
| sliderGif | 14779 | 39 | — | 0190-sliders.js |
| frameWithBand | 14819 | 12 | — | 0190-sliders.js |
| closedCurve | 14833 | 6 | — | 0190-sliders.js |
| selfCrossings | 14845 | 35 | — | 0190-sliders.js |
| crossesItself | 14880 | 40 | — | 0190-sliders.js |
| polarCover | 14929 | 42 | — | 0190-sliders.js |
| overlapShare | 14971 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15011 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15042 | 1 | — | 0190-sliders.js |
| curveValue | 15043 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15064 | 23 | — | 0190-sliders.js |
| computeCurves | 15087 | 12 | — | 0190-sliders.js |
| curvesBox | 15100 | 8 | — | 0190-sliders.js |
| drawCurves | 15108 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15128 | 10 | — | 0190-sliders.js |
| openPlot | 15138 | 213 | — | 0190-sliders.js |
| openPlotWith | 15359 | 30 | — | 0190-sliders.js |
| askEngine | 15394 | 4 | — | 0190-sliders.js |
| askNumber | 15403 | 4 | — | 0190-sliders.js |
| askText | 15409 | 1 | — | 0190-sliders.js |
| withoutC | 15413 | 8 | — | 0190-sliders.js |
| applyPending | 15422 | 45 | — | 0190-sliders.js |
| compute | 15481 | 100 | — | 0190-sliders.js |
| autoView | 15581 | 50 | — | 0190-sliders.js |
| ctlRoom | 15632 | 4 | — | 0190-sliders.js |
| withoutRoom | 15637 | 5 | — | 0190-sliders.js |
| gifRoom | 15643 | 5 | — | 0190-sliders.js |
| niceStep | 15648 | 6 | — | 0190-sliders.js |
| fmt | 15655 | 7 | — | 0190-sliders.js |
| gridValues | 15664 | 8 | — | 0190-sliders.js |
| viewOk | 15673 | 4 | — | 0190-sliders.js |
| draw | 15677 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15788 | 27 | — | 0190-sliders.js |
| shortValue | 15817 | 10 | — | 0190-sliders.js |
| zoom | 15827 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15858 | 134 | — | 0190-sliders.js |
| showPoint | 15992 | 22 | — | 0190-sliders.js |
| setItems | 16015 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16047 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16095 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16096 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16101 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16120 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16124 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16125 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16140 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16169 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16183 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16208 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16271 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16276 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16277 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16283 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16295 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16309 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16315 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16324 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16350 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16368 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16392 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16404 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16413 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16418 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16426 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16446 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16469 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16479 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16493 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16521 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16527 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16551 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16571 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16594 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16600 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16608 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16630 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16661 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16667 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16677 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16709 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16729 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16731 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16741 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16759 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16767 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16776 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16806 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16818 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16831 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16833 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16838 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16844 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16845 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16847 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16848 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16855 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16865 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16873 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16925 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16946 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16951 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16959 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16974 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17006 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17075 | 65 | — | 0230-area.js |
| syncAreaBox | 17141 | 8 | — | 0230-area.js |
| setAreaOpen | 17151 | 11 | — | 0230-area.js |
| revToggled | 17164 | 11 | — | 0230-area.js |
| revFailed | 17183 | 6 | — | 0230-area.js |
| revLit | 17189 | 1 | — | 0230-area.js |
| revTo3d | 17190 | 25 | — | 0230-area.js |
| revHint | 17217 | 13 | — | 0230-area.js |
| revReady | 17232 | 7 | — | 0230-area.js |
| buildShapes | 17243 | 27 | — | 0230-area.js |
| buildShapes2d | 17270 | 1 | — | 0230-area.js |
| drawShape2d | 17273 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17285 | 23 | — | 0230-area.js |
| areaG | 17308 | 1 | — | 0230-area.js |
| areaTyped | 17312 | 1 | — | 0230-area.js |
| areaPairChanged | 17313 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17385 | 16 | — | 0230-area.js |
| findCrossings | 17405 | 52 | — | 0230-area.js |
| crossingsOver | 17460 | 12 | — | 0230-area.js |
| short | 17473 | 1 | — | 0230-area.js |
| splitRoots | 17475 | 8 | — | 0230-area.js |
| computeArea | 17486 | 12 | — | 0230-area.js |
| areaNotDrawn | 17499 | 10 | — | 0230-area.js |
| areaKey | 17510 | 4 | — | 0230-area.js |
| showAreaMode | 17514 | 7 | — | 0230-area.js |
| setAreaMode | 17521 | 11 | — | 0230-area.js |
| revealArea | 17533 | 9 | — | 0230-area.js |
| computeAreaOnly | 17543 | 95 | — | 0230-area.js |
| seriesY | 17640 | 11 | — | 0230-area.js |
| drawArea | 17651 | 88 | — | 0230-area.js |
| fmtK | 17740 | 5 | — | 0230-area.js |
| revState | 17746 | 4 | — | 0230-area.js |
| revUndoable | 17750 | 12 | — | 0230-area.js |
| revRestore | 17762 | 7 | — | 0230-area.js |
| revOpen | 17770 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17789 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17790 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17792 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17797 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17809 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17812 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17825 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17840 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17889 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17896 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17903 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17914 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17937 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17958 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17972 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17982 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17986 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18041 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18043 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18189 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18216 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18307 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18453 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18485 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18498 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18514 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18515 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18517 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18529 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18542 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18549 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18553 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18564 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18770 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18787 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18953 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18971 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18974 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18998 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19018 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19025 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19050 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19063 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19129 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19242 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19277 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19290 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19320 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19342 | 1 | — | 0260-volume.js |
| shapeTo3d | 19344 | 7 | — | 0260-volume.js |
| buildVolume3d | 19351 | 146 | — | 0260-volume.js |
| volumeAuto | 19499 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19511 | 7 | — | 0260-volume.js |
| drawSphere | 19520 | 26 | — | 0260-volume.js |
| clearVolume | 19547 | 8 | — | 0260-volume.js |
| setVolumeShade | 19557 | 15 | — | 0260-volume.js |
| solidNow | 19580 | 7 | — | 0260-volume.js |
| showSolidValues | 19587 | 17 | — | 0260-volume.js |
| solidRefresh | 19605 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19610 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19617 | 30 | — | 0260-volume.js |
| volumeSetup | 19648 | 10 | — | 0260-volume.js |
| realRegion | 19668 | 10 | — | 0260-volume.js |
| findRealRegion | 19678 | 58 | — | 0260-volume.js |
| signChanges | 19737 | 9 | — | 0260-volume.js |
| polar | 19746 | 1 | — | 0260-volume.js |
| regionExpr | 19749 | 6 | — | 0260-volume.js |
| regionNumeric | 19757 | 10 | — | 0260-volume.js |
| regionDigits | 19768 | 1 | — | 0260-volume.js |
| regionExact | 19774 | 1 | — | 0260-volume.js |
| regionIntegral | 19777 | 8 | — | 0260-volume.js |
| aboutValue | 19786 | 1 | — | 0260-volume.js |
| computeVolume | 19789 | 32 | — | 0260-volume.js |
| encOffer | 19824 | 9 | — | 0260-volume.js |
| computeSurface | 19835 | 71 | — | 0260-volume.js |
| encD | 19929 | 1 | — | 0260-volume.js |
| encGrid | 19931 | 5 | — | 0260-volume.js |
| encParts | 19937 | 22 | — | 0260-volume.js |
| encEdge | 19961 | 14 | — | 0260-volume.js |
| nearSimples | 19976 | 12 | — | 0260-volume.js |
| nearSimple | 19988 | 1 | — | 0260-volume.js |
| shiftSq | 19990 | 1 | — | 0260-volume.js |
| encValues | 19992 | 1 | — | 0260-volume.js |
| encRound | 19994 | 39 | — | 0260-volume.js |
| encRect | 20035 | 33 | — | 0260-volume.js |
| encSum | 20070 | 28 | — | 0260-volume.js |
| encNumeric | 20100 | 6 | — | 0260-volume.js |
| encText | 20107 | 12 | — | 0260-volume.js |
| encExpr | 20121 | 13 | — | 0260-volume.js |
| encIntegral | 20136 | 20 | — | 0260-volume.js |
| encRegion | 20159 | 34 | — | 0260-volume.js |
| computeEnclosed | 20194 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20284 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20285 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20298 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20310 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20331 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20333 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20433 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20506 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20523 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20523 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20525 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20533 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20548 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20556 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20562 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20597 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20607 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20619 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20703 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20709 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20718 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20797 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20799 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20808 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20833 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20864 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20930 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20950 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20963 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20974 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20975 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20981 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21039 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21040 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21040 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21041 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21042 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21044 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21081 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21095 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21096 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21102 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21126 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21135 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21170 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21177 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21180 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21187 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21205 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21212 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21240 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21246 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21247 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21437 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21450 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21500 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21508 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21524 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21558 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21576 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21577 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21584 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21590 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21602 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21607 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21622 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21641 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21662 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21712 | 10 | — | 0290-3d-plot-1.js |
| labText | 21723 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21726 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21727 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21738 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21753 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21758 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21777 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21792 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21821 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21823 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21825 | 1 | — | 0290-3d-plot-1.js |
| digits | 21827 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21837 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21841 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21848 | 29 | — | 0290-3d-plot-1.js |
| digText | 21878 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21887 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21889 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21891 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21895 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21907 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21987 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21996 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22012 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22019 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22194 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22221 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22250 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22271 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22283 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22296 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22309 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22367 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22370 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22399 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22477 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22508 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22549 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22594 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22601 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22607 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22616 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22621 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22627 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22628 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22629 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22633 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22634 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22635 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22643 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22695 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22719 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22776 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22806 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22839 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22863 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22870 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22929 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22936 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23147 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23166 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23209 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23212 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23213 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23215 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23219 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23225 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23340 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23389 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23409 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23544 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23557 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23614 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23735 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23900 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23943 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24144 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24165 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24167 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24178 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24197 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24228 | 1 | — | 0310-3d-plot-3.js |
| pp | 24230 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24233 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24240 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24250 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24257 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24295 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24335 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24343 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24350 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24380 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24382 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24389 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24406 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24420 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24495 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24610 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24680 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24709 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24762 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24787 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24846 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24858 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25110 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25114 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25901 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25914 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25935 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25966 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26186 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26187 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26189 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26199 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26203 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26211 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26212 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26218 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26229 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26230 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26243 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26276 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26290 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26310 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26332 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26355 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26375 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26392 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26397 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26403 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26417 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26418 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26443 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26469 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26483 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26508 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26518 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26528 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26555 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27102 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27108 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27112 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27113 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27114 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27120 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27139 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27197 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27201 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27207 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27215 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27228 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27442 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27499 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27502 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27505 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27506 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27507 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27533 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27540 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27552 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27561 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27581 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27604 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27610 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27614 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27633 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27671 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27715 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27749 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27751 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27752 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27758 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27760 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27772 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27785 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27797 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27808 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27827 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27840 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27862 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27869 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27881 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27886 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27931 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27959 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27974 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28022 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28270 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28295 | 14 | — | 0380-user-definitions.js |
| noteNames | 28310 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28329 | 8 | — | 0380-user-definitions.js |
| noArgument | 28338 | 1 | — | 0380-user-definitions.js |
| savedForm | 28340 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28345 | 30 | — | 0380-user-definitions.js |
| renameDef | 28379 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28390 | 5 | — | 0380-user-definitions.js |
| defsNow | 28440 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28446 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28462 | 1 | — | 0380-user-definitions.js |
| openDefs | 28463 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28618 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28626 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28645 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28680 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28691 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28692 | 5 | — | 0400-history-search-selection.js |
| againFor | 28700 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28707 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28714 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28724 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28728 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28776 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28788 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28809 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28821 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28834 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28847 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28848 | 32 | — | 0400-history-search-selection.js |
| selKey | 28885 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28886 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28910 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28935 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28943 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28972 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28979 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28993 | 15 | — | 0400-history-search-selection.js |
| putSum | 29009 | 35 | — | 0400-history-search-selection.js |
| selMore | 29044 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29082 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29087 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29099 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29100 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29116 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29125 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29163 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29177 | 7 | — | 0410-memory-keys.js |
| showMemory | 29184 | 12 | — | 0410-memory-keys.js |
| memOp | 29202 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29222 | 1 | — | 0410-memory-keys.js |
| memRecall | 29231 | 3 | — | 0410-memory-keys.js |
| memAdd | 29236 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29310 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29315 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29330 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29348 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29363 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29380 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29385 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29402 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29412 | 5 | — | 0420-what-is-new.js |
| CARDS | 29419 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29430 | 5 | — | 0420-what-is-new.js |
| closeNews | 29437 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29438 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29482 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29505 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29506 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29509 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29520 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29522 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29550 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29556 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29564 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29569 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29578 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29628 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29630 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29646 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29656 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29666 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29674 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29676 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29697 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29719 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29737 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29746 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29763 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29766 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29772 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29781 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29791 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29802 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29827 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29831 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29838 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29859 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29860 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29874 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29880 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29886 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29901 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30005 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30012 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30040 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30046 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30055 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30062 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30069 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30075 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30080 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30085 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30086 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30087 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30096 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30101 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30112 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30119 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30143 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30146 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30160 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30161 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30170 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30201 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30211 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30216 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30219 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30222 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30226 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30237 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30256 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30510 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30527 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30529 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30537 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30541 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30548 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30557 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30564 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30571 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30594 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30595 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30599 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30611 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30625 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30687 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30720 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30807 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30824 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30829 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30835 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30873 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30875 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30877 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30880 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30887 | 1 | — | 0440-everyday-calculations.js |
| grown | 30890 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30895 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31009 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31011 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31051 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31058 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31060 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31061 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31070 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31076 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31082 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31099 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31100 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31104 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31164 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31172 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31179 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31194 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31258 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31357 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31431 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31482 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31559 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31603 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31613 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31675 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31682 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31684 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31704 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31705 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31706 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31708 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31711 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31712 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31758 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31773 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31777 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31783 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31789 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31836 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31852 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31854 | 5 | — | 0460-statistics-1.js |
| statNum | 31860 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31875 | 5 | — | 0460-statistics-1.js |
| statVal | 31884 | 4 | — | 0460-statistics-1.js |
| statPlain | 31896 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31907 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31919 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31931 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31944 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31951 | 4 | — | 0460-statistics-1.js |
| statMedian | 31961 | 1 | — | 0460-statistics-1.js |
| statSum | 31965 | 5 | — | 0460-statistics-1.js |
| statDevs | 31972 | 4 | — | 0460-statistics-1.js |
| statOne | 31977 | 17 | — | 0460-statistics-1.js |
| allSame | 31997 | 1 | — | 0460-statistics-1.js |
| statLine | 32000 | 17 | — | 0460-statistics-1.js |
| statR2 | 32020 | 9 | — | 0460-statistics-1.js |
| statModels | 32030 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32155 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32169 | 1 | — | 0460-statistics-1.js |
| notePut | 32170 | 1 | — | 0460-statistics-1.js |
| noteSum | 32171 | 1 | — | 0460-statistics-1.js |
| cellPut | 32174 | 1 | — | 0460-statistics-1.js |
| cellSum | 32175 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32176 | 21 | — | 0460-statistics-1.js |
| slipKey | 32225 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32227 | 155 | — | 0460-statistics-1.js |
| importDecode | 32399 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32417 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32438 | 7 | — | 0460-statistics-1.js |
| importParse | 32446 | 33 | — | 0460-statistics-1.js |
| importFailText | 32479 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32493 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32508 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32584 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32608 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32614 | 2 | — | 0460-statistics-1.js |
| noteWord | 32618 | 1 | — | 0460-statistics-1.js |
| noteUses | 32620 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32634 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33347 | 9 | — | 0470-statistics-2.js |
| DISTS | 33357 | 7 | — | 0470-statistics-2.js |
| distCheck | 33366 | 7 | — | 0470-statistics-2.js |
| distPdf | 33374 | 14 | — | 0470-statistics-2.js |
| distMoments | 33409 | 7 | — | 0470-statistics-2.js |
| distRange | 33416 | 8 | — | 0470-statistics-2.js |
| distExpr | 33430 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33445 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33465 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33508 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33536 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33552 | 8 | — | 0470-statistics-2.js |
| tickNum | 33560 | 1 | — | 0470-statistics-2.js |
| binStep | 33564 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33575 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33577 | 1 | — | 0470-statistics-2.js |
| statsNow | 33583 | 1 | — | 0470-statistics-2.js |
| statsWith | 33590 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33602 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33625 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33639 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34395 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34401 | 5 | — | 0470-statistics-2.js |
| unitKind | 34419 | 1 | — | 0470-statistics-2.js |
| convUnits | 34422 | 1 | — | 0470-statistics-2.js |
| unitShort | 34424 | 1 | — | 0470-statistics-2.js |
| unitName | 34426 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34428 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34429 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34431 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34433 | 4 | — | 0470-statistics-2.js |
| plainText | 34443 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34445 | 6 | — | 0470-statistics-2.js |
| currencySign | 34452 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34459 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34465 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34467 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34470 | 1 | — | 0470-statistics-2.js |
| unitParts | 34472 | 13 | — | 0470-statistics-2.js |
| unitWords | 34486 | 1 | — | 0470-statistics-2.js |
| unitFind | 34488 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34510 | 33 | — | 0470-statistics-2.js |
| openConverter | 34545 | 5 | — | 0470-statistics-2.js |
| convertPane | 34557 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34564 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35028 | 7 | — | 0480-tools-1.js |
| toolTexts | 35040 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35053 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35062 | 4 | — | 0480-tools-1.js |
| toolMoment | 35071 | 1 | — | 0480-tools-1.js |
| toolCopy | 35072 | 1 | — | 0480-tools-1.js |
| toolKeep | 35073 | 1 | — | 0480-tools-1.js |
| toolMemo | 35075 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35076 | 1 | — | 0480-tools-1.js |
| itApi | 35077 | 8 | — | 0480-tools-1.js |
| loadCAD | 35086 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35092 | 4 | — | 0480-tools-1.js |
| cadApi | 35096 | 12 | — | 0480-tools-1.js |
| openCAD | 35108 | 4 | — | 0480-tools-1.js |
| pickCad | 35114 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35139 | 8 | — | 0480-tools-1.js |
| cadArrived | 35147 | 26 | — | 0480-tools-1.js |
| loadAR | 35174 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35177 | 4 | — | 0480-tools-1.js |
| arApi | 35183 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35190 | 3 | — | 0480-tools-1.js |
| loadTech | 35196 | 4 | — | 0480-tools-1.js |
| jsonOf | 35200 | 1 | — | 0480-tools-1.js |
| techApi | 35201 | 23 | — | 0480-tools-1.js |
| openTech | 35224 | 3 | — | 0480-tools-1.js |
| openToolLine | 35228 | 1 | — | 0480-tools-1.js |
| itKindOf | 35233 | 17 | — | 0480-tools-1.js |
| itWork | 35250 | 4 | — | 0480-tools-1.js |
| itPreview | 35255 | 8 | — | 0480-tools-1.js |
| itCommit | 35264 | 13 | — | 0480-tools-1.js |
| updateItBand | 35280 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35296 | 3 | — | 0480-tools-1.js |
| useTool | 35299 | 12 | — | 0480-tools-1.js |
| toolRow | 35311 | 5 | — | 0480-tools-1.js |
| openTools | 35317 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35387 | 2 | — | 0480-tools-1.js |
| PV | 35390 | 23 | — | 0480-tools-1.js |
| PHYS | 35415 | 146 | — | 0480-tools-1.js |
| typedSig | 35563 | 8 | — | 0480-tools-1.js |
| sigRound | 35575 | 17 | — | 0480-tools-1.js |
| unitShow | 35593 | 1 | — | 0480-tools-1.js |
| supNum | 35594 | 1 | — | 0480-tools-1.js |
| unitDim | 35597 | 8 | — | 0480-tools-1.js |
| closedExpr | 35608 | 1 | — | 0480-tools-1.js |
| physValue | 35609 | 16 | — | 0480-tools-1.js |
| physParse | 35626 | 6 | — | 0480-tools-1.js |
| physAsk | 35645 | 1 | — | 0480-tools-1.js |
| physGate | 35647 | 25 | — | 0480-tools-1.js |
| physSolve | 35672 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35724 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35921 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35922 | 1 | — | 0480-tools-1.js |
| prRng | 35925 | 5 | — | 0480-tools-1.js |
| prGcd | 35930 | 1 | — | 0480-tools-1.js |
| prQ | 35931 | 1 | — | 0480-tools-1.js |
| prQtext | 35932 | 1 | — | 0480-tools-1.js |
| prPoly | 35935 | 9 | — | 0480-tools-1.js |
| prMake | 35945 | 75 | — | 0480-tools-1.js |
| prSteps | 36021 | 1 | — | 0480-tools-1.js |
| prAsk | 36022 | 6 | — | 0480-tools-1.js |
| prAnswer | 36029 | 8 | — | 0480-tools-1.js |
| prParts | 36038 | 7 | — | 0480-tools-1.js |
| prJudge | 36046 | 23 | — | 0480-tools-1.js |
| prHint | 36070 | 11 | — | 0480-tools-1.js |
| prRedo | 36081 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36082 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36083 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36087 | 2 | — | 0480-tools-1.js |
| prIsIT | 36089 | 1 | — | 0480-tools-1.js |
| prSub | 36090 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36091 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36092 | 76 | — | 0480-tools-1.js |
| prAskIT | 36168 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36194 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36206 | 18 | — | 0480-tools-1.js |
| prHintIT | 36225 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36253 | 32 | — | 0480-tools-1.js |
| itGoName | 36401 | 6 | — | 0490-tools-2.js |
| itGo | 36407 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36412 | 23 | — | 0490-tools-2.js |
| openITIndex | 36435 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36449 | 13 | — | 0490-tools-2.js |
| prPrint | 36462 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36472 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36582 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36666 | 1 | — | 0490-tools-2.js |
| cardOf | 36675 | 1 | — | 0490-tools-2.js |
| levelName | 36676 | 1 | — | 0490-tools-2.js |
| openLearn | 36677 | 31 | — | 0490-tools-2.js |
| cardGraph | 36709 | 37 | — | 0490-tools-2.js |
| cardExample | 36750 | 18 | — | 0490-tools-2.js |
| cardSection | 36768 | 1 | — | 0490-tools-2.js |
| symLearned | 36785 | 1 | — | 0490-tools-2.js |
| symDictInto | 36786 | 25 | — | 0490-tools-2.js |
| symExample | 36815 | 7 | — | 0490-tools-2.js |
| symSlider | 36823 | 28 | — | 0490-tools-2.js |
| openSymCard | 36852 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36879 | 33 | — | 0490-tools-2.js |
| openCard | 36913 | 35 | — | 0490-tools-2.js |
| autoArgs | 36949 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36950 | 27 | — | 0490-tools-2.js |
| keyWhere | 36981 | 8 | — | 0490-tools-2.js |
| howShown | 36989 | 1 | — | 0490-tools-2.js |
| howGo | 36990 | 1 | — | 0490-tools-2.js |
| howRow | 36991 | 9 | — | 0490-tools-2.js |
| cardForLine | 37001 | 24 | — | 0490-tools-2.js |
| cardKeys | 37026 | 1 | — | 0490-tools-2.js |
| cardHow | 37031 | 7 | — | 0490-tools-2.js |
| lsE | 37039 | 1 | — | 0490-tools-2.js |
| lsS | 37040 | 1 | — | 0490-tools-2.js |
| ownText | 37042 | 1 | — | 0490-tools-2.js |
| lessonFill | 37053 | 10 | — | 0490-tools-2.js |
| prHow | 37065 | 1 | — | 0490-tools-2.js |
| unitSheet | 37068 | 10 | — | 0490-tools-2.js |
| newestLine | 37081 | 1 | — | 0490-tools-2.js |
| openToolId | 37082 | 1 | — | 0490-tools-2.js |
| open3dTry | 37084 | 7 | — | 0490-tools-2.js |
| needLine | 37091 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37092 | 36 | — | 0490-tools-2.js |
| openAppCard | 37128 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37147 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37152 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37160 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37170 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37204 | 8 | — | 0500-lists.js |
| openLists | 37212 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37236 | 2 | — | 0510-result-actions.js |
| copyActs | 37238 | 1 | — | 0510-result-actions.js |
| valueSheet | 37239 | 6 | — | 0510-result-actions.js |
| resultSheet | 37253 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37266 | 7 | — | 0510-result-actions.js |
| keepResult | 37281 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37291 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37472 | 24 | — | 0520-settings.js |
| openSettings | 37496 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37705 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37747 | 1 | — | 0520-settings.js |
| updateChips | 37748 | 12 | — | 0520-settings.js |
| fitBar | 37768 | 6 | — | 0520-settings.js |
| fitEntry | 37793 | 33 | — | 0520-settings.js |
| fieldInSight | 37828 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37838 | 10 | — | 0520-settings.js |
| precisionOther | 37849 | 6 | — | 0520-settings.js |
| cycle | 37855 | 7 | — | 0520-settings.js |
| quickNow | 37866 | 1 | — | 0520-settings.js |
| quickSheet | 37867 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37889 | 6 | — | 0520-settings.js |
| saveSettings | 37900 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37918 | 5 | — | 0530-about.js |
| shareApp | 37924 | 6 | — | 0530-about.js |
| sendFeedback | 37932 | 9 | — | 0530-about.js |
| openAbout | 37941 | 53 | — | 0530-about.js |
| loadLicenses | 37995 | 10 | — | 0530-about.js |
| openLicenses | 38005 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38034 | 1 | — | 0540-pro.js |
| proPrompt | 38040 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38077 | 5 | — | 0540-pro.js |
| openTerms | 38085 | 1 | — | 0540-pro.js |
| cautionLine | 38091 | 4 | — | 0540-pro.js |
| joinSentences | 38096 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38101 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38113 | 1 | — | 0540-pro.js |
| PRO_LINE | 38115 | 24 | — | 0540-pro.js |
| PRO_INFO | 38140 | 32 | — | 0540-pro.js |
| proFeatures | 38176 | 7 | — | 0540-pro.js |
| proIco | 38206 | 6 | — | 0540-pro.js |
| freeFeatures | 38213 | 6 | — | 0540-pro.js |
| openPro | 38219 | 7 | — | 0540-pro.js |
| proStrip | 38230 | 18 | — | 0540-pro.js |
| fillPro | 38248 | 78 | — | 0540-pro.js |
| buyPro | 38326 | 4 | — | 0540-pro.js |
| restorePro | 38330 | 5 | — | 0540-pro.js |
| proChanged | 38336 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38352 | 30 | — | 0550-export.js |
| plainNumber | 38387 | 4 | — | 0550-export.js |
| clearHistImport | 38399 | 4 | histImport | 0550-export.js |
| importHistory | 38403 | 6 | histImport | 0550-export.js |
| csvContext | 38424 | 6 | — | 0550-export.js |
| readContext | 38430 | 13 | — | 0550-export.js |
| mapSnapshot | 38443 | 1 | — | 0550-export.js |
| fitFormOk | 38448 | 1 | — | 0550-export.js |
| histArith | 38449 | 1 | — | 0550-export.js |
| histValueOk | 38450 | 1 | — | 0550-export.js |
| saysExact | 38453 | 1 | — | 0550-export.js |
| keptValueOk | 38454 | 1 | — | 0550-export.js |
| histDec | 38462 | 1 | — | 0550-export.js |
| histValueCell | 38481 | 1 | — | 0550-export.js |
| histSolFits | 38484 | 9 | — | 0550-export.js |
| histValueFits | 38496 | 21 | — | 0550-export.js |
| histToolFromFile | 38521 | 15 | — | 0550-export.js |
| exprForm | 38540 | 1 | — | 0550-export.js |
| histKeyExpr | 38541 | 1 | — | 0550-export.js |
| histFromComma | 38543 | 7 | — | 0550-export.js |
| histFromFile | 38554 | 6 | — | 0550-export.js |
| histExprFromFile | 38563 | 4 | — | 0550-export.js |
| histMinute | 38569 | 1 | — | 0550-export.js |
| histFileSame | 38582 | 23 | — | 0550-export.js |
| histAnswerKey | 38608 | 6 | — | 0550-export.js |
| histSameLine | 38617 | 2 | — | 0550-export.js |
| renumberRead | 38623 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38638 | 6 | — | 0550-export.js |
| parseHistoryFile | 38645 | 102 | — | 0550-export.js |
| histCsvKey | 38773 | 1 | — | 0550-export.js |
| readHistoryFile | 38782 | 85 | histPinned | 0550-export.js |
| historyFileText | 38871 | 1 | — | 0550-export.js |
| exportHistory | 38874 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38898 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38903 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38911 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38921 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38927 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38936 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38954 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38984 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39007 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39019 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39030 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39071 | 7 | — | 0570-back-pause.js |
| resetKeys | 39082 | 5 | — | 0570-back-pause.js |
| resetSheet | 39087 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39112 | 12 | — | 0570-back-pause.js |
| undoReady | 39126 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39130 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39132 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39135 | 7 | — | 0570-back-pause.js |
| resetAll | 39142 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39172 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39181 | 23 | — | 0570-back-pause.js |
| defsOf | 39204 | 1 | — | 0570-back-pause.js |
| namesGone | 39206 | 10 | — | 0570-back-pause.js |
| putBackLater | 39219 | 7 | — | 0570-back-pause.js |
| lostSheet | 39228 | 10 | — | 0570-back-pause.js |
| resetUndo | 39238 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39299 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39308 | 4 | — | 0570-back-pause.js |
| plainObj | 39312 | 1 | — | 0570-back-pause.js |
| keptInner | 39314 | 1 | — | 0570-back-pause.js |
| nameOk | 39316 | 1 | — | 0570-back-pause.js |
| textOk | 39317 | 1 | — | 0570-back-pause.js |
| defVarOk | 39318 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39319 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39322 | 2 | — | 0570-back-pause.js |
| backupValue | 39325 | 57 | — | 0570-back-pause.js |
| backupCheck | 39385 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39434 | 4 | — | 0570-back-pause.js |
| utf8Size | 39459 | 10 | — | 0570-back-pause.js |
| megabytes | 39469 | 1 | — | 0570-back-pause.js |
| groupedInt | 39470 | 1 | — | 0570-back-pause.js |
| backupOver | 39472 | 35 | — | 0570-back-pause.js |
| backupData | 39508 | 24 | — | 0570-back-pause.js |
| backupExport | 39532 | 31 | — | 0570-back-pause.js |
| backupSaved | 39564 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39578 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39596 | 13 | — | 0570-back-pause.js |
| backupArrived | 39610 | 7 | — | 0570-back-pause.js |
| backupSheet | 39618 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39648 | 1 | — | 0570-back-pause.js |
| defineEach | 39650 | 13 | — | 0570-back-pause.js |
| backupApply | 39663 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39714 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39715 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39748 | 3 | — | 0580-boot.js |
| activeSkin | 39751 | 1 | — | 0580-boot.js |
| skinFace | 39753 | 6 | — | 0580-boot.js |
| openSettingAt | 39760 | 8 | — | 0580-boot.js |
| openThemes | 39769 | 5 | — | 0580-boot.js |
| closeSkinTip | 39779 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39780 | 21 | skinTip | 0580-boot.js |
| tellBars | 39804 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39814 | 7 | — | 0580-boot.js |
| addKeyHint | 39822 | 4 | — | 0580-boot.js |
| syncKeyHints | 39826 | 6 | — | 0580-boot.js |
| fitKeyHints | 39834 | 13 | — | 0580-boot.js |
| applyTheme | 39848 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39879 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39904 | 18 | — | 0580-boot.js |
| chooseLanguage | 39925 | 5 | — | 0580-boot.js |
| langAutoLabel | 39931 | 5 | — | 0580-boot.js |
| langAutoNote | 39936 | 1 | — | 0580-boot.js |
| setLanguage | 39937 | 27 | — | 0580-boot.js |
| laterScript | 39993 | 23 | — | 0580-boot.js |
| holdTaps | 40018 | 18 | — | 0580-boot.js |
| readKatex | 40037 | 19 | — | 0580-boot.js |
| wordsMoved | 40060 | 7 | — | 0580-boot.js |
| afterStart | 40067 | 1 | — | 0580-boot.js |
| boot | 40068 | 38 | — | 0580-boot.js |
| startEngine | 40108 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40110 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40157 | 7 | — | 0580-boot.js |
