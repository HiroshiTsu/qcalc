# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,593、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24958 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33139 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32157 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26378 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5895 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34062 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24702 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27833 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29960 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15028 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36931 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18410 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27048 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23787 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9882 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21093 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35213 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22780 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21865 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18633 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12406 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23579 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31750 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28262 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19197 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34908 | 146 | tools | 0480-tools-1.js |
| revShells | 17889 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18153 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5191 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15732 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12576 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1932 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2927 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1753 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11624 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1939 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2432 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28443 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8990 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2894 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28556 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32029 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1936 | 61 | 2 | keepLine, releaseKept |
| histSel | 1913 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1941 | 8 | 2 | liveCell, liveCellOff |
| page | 2223 | 8 | 2 | setPage, settingsChanged |
| sugData | 13768 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1915 | 5 | 2 | memAdd, memOp |
| backupTip | 39131 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1913 | 4 | 2 | closeNews, showNews |
| fromBand | 1942 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5817 | 4 | 2 | commit, commitWork |
| stopping | 5817 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39196 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1913 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1941 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2012 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1940 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3699 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5817 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13089 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13768 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37825 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38439 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 30 | 1 | applyNumFmt |
| engineReady | 3699 | 13 | 1 | tryEngine |
| ansNos | 1771 | 10 | 1 | setAnsNos |
| PRO | 1311 | 6 | 1 | proChanged |
| dualKeys | 2432 | 6 | 1 | applyDualKeys |
| keysFolded | 2476 | 6 | 1 | foldKeys |
| rpnKeys | 2387 | 5 | 1 | buildKeypad |
| histTouching | 1955 | 4 | 1 | histTouchEnd |
| digitsSeen | 29376 | 4 | 1 | digitsMark |
| histReveal | 1945 | 3 | 1 | revealHistLine |
| pinch | 2072 | 3 | 1 | bindPinch |
| engineName | 37337 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1940 | 2 | 1 | showPreview |
| progEl | 2604 | 2 | 1 | progBand |
| rpnEl | 2804 | 2 | 1 | rpnPaint |
| previewTimer | 3699 | 2 | 1 | exprChanged |
| busyTimer | 5817 | 2 | 1 | commitWork |
| flashTimer | 6188 | 2 | 1 | flashRecorded |
| iRad | 16143 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 880 | 1 | — | 0040-settings.js |
| clampText | 881 | 1 | — | 0040-settings.js |
| textFactor | 882 | 1 | — | 0040-settings.js |
| textScale | 883 | 1 | — | 0040-settings.js |
| histScale | 884 | 1 | — | 0040-settings.js |
| wrapMode | 892 | 1 | — | 0040-settings.js |
| wrapChars | 893 | 1 | — | 0040-settings.js |
| applyWrap | 894 | 5 | — | 0040-settings.js |
| applyTextSize | 903 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 919 | 5 | refitT | 0040-settings.js |
| setTextFactor | 926 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1002 | 4 | — | 0050-number-format.js |
| localeFormat | 1009 | 11 | — | 0050-number-format.js |
| groupLike | 1027 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1042 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1084 | 14 | — | 0050-number-format.js |
| isDigit | 1098 | 1 | — | 0050-number-format.js |
| dotInComma | 1100 | 1 | — | 0050-number-format.js |
| ungroupDots | 1106 | 5 | — | 0050-number-format.js |
| unApart | 1114 | 1 | — | 0050-number-format.js |
| toInternal | 1115 | 12 | — | 0050-number-format.js |
| basedPoint | 1128 | 1 | — | 0050-number-format.js |
| toDisplay | 1133 | 1 | — | 0050-number-format.js |
| answerDisplay | 1135 | 1 | — | 0050-number-format.js |
| withSigns | 1136 | 7 | — | 0050-number-format.js |
| displayed | 1143 | 8 | — | 0050-number-format.js |
| mathSource | 1168 | 13 | — | 0050-number-format.js |
| commaMath | 1182 | 17 | — | 0050-number-format.js |
| decSign | 1200 | 1 | — | 0050-number-format.js |
| digitSpaces | 1212 | 27 | — | 0050-number-format.js |
| groupedRun | 1242 | 11 | — | 0050-number-format.js |
| barsProblem | 1256 | 5 | — | 0050-number-format.js |
| formatProblem | 1262 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1312 | 8 | — | 0060-pro.js |
| proOffered | 1320 | 1 | — | 0060-pro.js |
| hasPro | 1321 | 1 | — | 0060-pro.js |
| proGate | 1392 | 6 | — | 0060-pro.js |
| maxPrecision | 1398 | 1 | — | 0060-pro.js |
| try3dLeft | 1408 | 4 | — | 0060-pro.js |
| can3d | 1412 | 1 | — | 0060-pro.js |
| may3d | 1414 | 1 | — | 0060-pro.js |
| open3dOk | 1416 | 6 | — | 0060-pro.js |
| startTry3d | 1422 | 6 | — | 0060-pro.js |
| endTry3d | 1429 | 7 | — | 0060-pro.js |
| showTry3d | 1436 | 1 | — | 0060-pro.js |
| trycadLeft | 1441 | 1 | — | 0060-pro.js |
| trycadMark | 1445 | 1 | — | 0060-pro.js |
| trycadWasOn | 1446 | 1 | — | 0060-pro.js |
| cadOk | 1447 | 12 | — | 0060-pro.js |
| endTrycad | 1459 | 6 | — | 0060-pro.js |
| left3d | 1467 | 6 | — | 0060-pro.js |
| reviewApi | 1497 | 4 | — | 0060-pro.js |
| reviewRec | 1501 | 1 | — | 0060-pro.js |
| installTime | 1509 | 6 | — | 0060-pro.js |
| reviewWhy | 1516 | 22 | — | 0060-pro.js |
| reviewMoment | 1539 | 6 | — | 0060-pro.js |
| askReview | 1545 | 6 | — | 0060-pro.js |
| reviewNote | 1551 | 1 | — | 0060-pro.js |
| noteUse | 1557 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1562 | 9 | — | 0060-pro.js |
| reviewDone | 1572 | 7 | — | 0060-pro.js |
| decimalsOnly | 1586 | 1 | — | 0060-pro.js |
| withFraction | 1588 | 1 | — | 0060-pro.js |
| optsFor | 1589 | 4 | — | 0060-pro.js |
| addNotes | 1596 | 4 | — | 0060-pro.js |
| exactBeside | 1603 | 4 | — | 0060-pro.js |
| plainerForms | 1607 | 19 | — | 0060-pro.js |
| engineOpts | 1626 | 7 | — | 0060-pro.js |
| timeLimit | 1658 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1676 | 14 | — | 0070-history.js |
| histLineCheck | 1718 | 16 | — | 0070-history.js |
| validAnsNo | 1734 | 1 | — | 0070-history.js |
| histNoOf | 1752 | 1 | — | 0070-history.js |
| numberLines | 1755 | 6 | histNo | 0070-history.js |
| ansSkip | 1770 | 1 | — | 0070-history.js |
| setAnsNos | 1779 | 4 | ansNos | 0070-history.js |
| ansOf | 1785 | 13 | — | 0070-history.js |
| ansFollowHistory | 1800 | 9 | — | 0070-history.js |
| ansOfNow | 1810 | 7 | — | 0070-history.js |
| keepAsAns | 1819 | 15 | — | 0070-history.js |
| ansAgain | 1834 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1857 | 6 | — | 0070-history.js |
| ansNowAt | 1864 | 6 | — | 0070-history.js |
| toAsk | 1885 | 1 | — | 0070-history.js |
| askUses | 1886 | 16 | — | 0070-history.js |
| saveHistoryNow | 1903 | 1 | — | 0070-history.js |
| trimHistory | 1906 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1966 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1972 | 1 | — | 0080-elements-1.js |
| histUser | 1973 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1974 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2000 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2015 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2026 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2048 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2054 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2073 | 1 | — | 0080-elements-1.js |
| pinchApply | 2076 | 9 | — | 0080-elements-1.js |
| freezeLong | 2089 | 9 | — | 0080-elements-1.js |
| thawLong | 2098 | 1 | — | 0080-elements-1.js |
| bindPinch | 2099 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2209 | 1 | — | 0080-elements-1.js |
| makeKey | 2248 | 46 | — | 0080-elements-1.js |
| bindPress | 2297 | 25 | — | 0080-elements-1.js |
| openVarPop | 2325 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2337 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2343 | 1 | — | 0080-elements-1.js |
| symPage | 2347 | 23 | — | 0080-elements-1.js |
| symFields | 2371 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2388 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2434 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2457 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2458 | 12 | — | 0080-elements-1.js |
| foldKeys | 2477 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2493 | 35 | — | 0080-elements-1.js |
| setPage | 2528 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2541 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2554 | 9 | — | 0080-elements-1.js |
| progOn | 2574 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2575 | 4 | — | 0080-elements-1.js |
| progType | 2580 | 7 | — | 0080-elements-1.js |
| progInt | 2588 | 5 | — | 0080-elements-1.js |
| progParts | 2593 | 11 | — | 0080-elements-1.js |
| progBand | 2605 | 10 | progEl | 0080-elements-1.js |
| progSave | 2615 | 1 | — | 0080-elements-1.js |
| rpnClean | 2631 | 10 | — | 0080-elements-1.js |
| rpnItem | 2642 | 8 | — | 0080-elements-1.js |
| rpnLine | 2651 | 1 | — | 0080-elements-1.js |
| rpnFill | 2653 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2660 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2667 | 1 | — | 0080-elements-1.js |
| rpnSave | 2669 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2670 | 1 | — | 0080-elements-1.js |
| rpnKey | 2674 | 7 | — | 0080-elements-1.js |
| rpnArg | 2684 | 14 | — | 0080-elements-1.js |
| rpnWork | 2701 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2711 | 1 | — | 0080-elements-1.js |
| rpnTake | 2712 | 16 | — | 0080-elements-1.js |
| rpnOp | 2728 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2753 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2764 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2775 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2781 | 7 | — | 0080-elements-1.js |
| rpnShown | 2792 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2805 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2834 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2837 | 6 | — | 0080-elements-1.js |
| progRefresh | 2844 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2849 | 37 | — | 0080-elements-1.js |
| offerUndo | 2895 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2900 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2918 | 6 | — | 0080-elements-1.js |
| nfOpts | 2928 | 1 | — | 0080-elements-1.js |
| tgt | 2932 | 1 | — | 0080-elements-1.js |
| boxed | 2932 | 1 | — | 0080-elements-1.js |
| targetChanged | 2935 | 1 | — | 0080-elements-1.js |
| boxSelected | 2937 | 1 | — | 0080-elements-1.js |
| stepOver | 2939 | 1 | — | 0080-elements-1.js |
| insert | 2940 | 34 | — | 0080-elements-1.js |
| naturalKey | 2979 | 17 | — | 0080-elements-1.js |
| naturalMove | 2998 | 11 | — | 0080-elements-1.js |
| mlOn | 3017 | 1 | — | 0080-elements-1.js |
| mlSetup | 3028 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3059 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3061 | 1 | — | 0080-elements-1.js |
| mlFromField | 3065 | 22 | — | 0080-elements-1.js |
| mlPlain | 3087 | 5 | — | 0080-elements-1.js |
| mlChanged | 3094 | 9 | — | 0080-elements-1.js |
| mlText | 3103 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3104 | 2 | — | 0080-elements-1.js |
| mlWords | 3107 | 5 | — | 0080-elements-1.js |
| mlInsert | 3113 | 14 | — | 0080-elements-1.js |
| mlAction | 3128 | 8 | — | 0080-elements-1.js |
| action | 3136 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3226 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3345 | 14 | — | 0080-elements-1.js |
| autosize | 3359 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3381 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3388 | 15 | — | 0080-elements-1.js |
| revealX | 3403 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3426 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3461 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3462 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3498 | 1 | — | 0086-key-modes.js |
| kmParen | 3500 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3506 | 5 | — | 0086-key-modes.js |
| kmBuild | 3511 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 4 | — | 0086-key-modes.js |
| kmSync | 3548 | 23 | — | 0086-key-modes.js |
| kmLeave | 3572 | 1 | — | 0086-key-modes.js |
| focusExpr | 3573 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3587 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3606 | 9 | — | 0090-elements-2.js |
| givenExpr | 3622 | 45 | — | 0090-elements-2.js |
| stopped | 3668 | 1 | — | 0090-elements-2.js |
| partOnly | 3670 | 14 | — | 0090-elements-2.js |
| leftOver | 3685 | 4 | — | 0090-elements-2.js |
| normalizeField | 3689 | 7 | — | 0090-elements-2.js |
| draftNow | 3701 | 1 | — | 0090-elements-2.js |
| noteField | 3706 | 9 | — | 0090-elements-2.js |
| stepField | 3715 | 13 | — | 0090-elements-2.js |
| syncTyping | 3751 | 1 | — | 0090-elements-2.js |
| exprChanged | 3752 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3775 | 1 | — | 0090-elements-2.js |
| asRead | 3776 | 1 | — | 0090-elements-2.js |
| treeProblem | 3784 | 28 | — | 0090-elements-2.js |
| isOpen | 3813 | 1 | — | 0090-elements-2.js |
| updateMathView | 3817 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3850 | 9 | — | 0090-elements-2.js |
| mathMarks | 3862 | 9 | — | 0090-elements-2.js |
| naturalSource | 3877 | 8 | — | 0090-elements-2.js |
| revealAt | 3885 | 10 | — | 0090-elements-2.js |
| revealIn | 3896 | 5 | — | 0090-elements-2.js |
| inputNotes | 3947 | 72 | — | 0090-elements-2.js |
| withNotes | 4021 | 10 | — | 0090-elements-2.js |
| previewFor | 4033 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4058 | 9 | — | 0090-elements-2.js |
| previewRefs | 4070 | 9 | — | 0090-elements-2.js |
| stopPreview | 4081 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4082 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4121 | 17 | — | 0090-elements-2.js |
| resultOf | 4140 | 1 | — | 0090-elements-2.js |
| shownText | 4141 | 6 | — | 0090-elements-2.js |
| displayResult | 4147 | 7 | — | 0090-elements-2.js |
| typedAgain | 4158 | 5 | — | 0090-elements-2.js |
| copyResultText | 4163 | 5 | — | 0090-elements-2.js |
| latexOf | 4171 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4205 | 20 | — | 0090-elements-2.js |
| ungroupText | 4227 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4233 | 4 | — | 0090-elements-2.js |
| resultText | 4237 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4248 | 40 | — | 0090-elements-2.js |
| supText | 4301 | 1 | — | 0090-elements-2.js |
| topApprox | 4303 | 13 | — | 0090-elements-2.js |
| answerWords | 4319 | 6 | — | 0090-elements-2.js |
| resultLines | 4326 | 7 | — | 0090-elements-2.js |
| hasUnits | 4334 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4342 | 7 | — | 0090-elements-2.js |
| numberNodes | 4352 | 41 | — | 0090-elements-2.js |
| plainInto | 4394 | 14 | — | 0090-elements-2.js |
| groupText | 4414 | 14 | — | 0090-elements-2.js |
| mathWords | 4432 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4496 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4527 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4564 | 7 | — | 0090-elements-2.js |
| showResult | 4571 | 20 | — | 0090-elements-2.js |
| showReply | 4591 | 1 | — | 0090-elements-2.js |
| fitLines | 4594 | 34 | — | 0090-elements-2.js |
| isMathWord | 4631 | 1 | — | 0090-elements-2.js |
| mathResult | 4634 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4848 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4849 | 6 | — | 0090-elements-2.js |
| argName | 4935 | 8 | — | 0090-elements-2.js |
| argNames | 4943 | 1 | — | 0090-elements-2.js |
| kindText | 4944 | 7 | — | 0090-elements-2.js |
| localMessage | 4953 | 16 | — | 0090-elements-2.js |
| sayable | 4977 | 1 | — | 0090-elements-2.js |
| POLE | 4978 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4979 | 1 | — | 0090-elements-2.js |
| typedCall | 4981 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4985 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4996 | 1 | — | 0100-giac-1.js |
| casKind | 5000 | 4 | — | 0100-giac-1.js |
| lateReply | 5004 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5006 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5019 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5020 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5030 | 7 | — | 0100-giac-1.js |
| casHint | 5038 | 13 | — | 0100-giac-1.js |
| casLoad | 5054 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5058 | 9 | — | 0100-giac-1.js |
| casFailText | 5069 | 1 | — | 0100-giac-1.js |
| casPlain | 5076 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5077 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5082 | 6 | — | 0100-giac-1.js |
| casChecks | 5091 | 1 | — | 0100-giac-1.js |
| casSame | 5092 | 1 | — | 0100-giac-1.js |
| casClose | 5092 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5093 | 1 | — | 0100-giac-1.js |
| casCheck | 5093 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5100 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5130 | 21 | — | 0100-giac-1.js |
| casAngled | 5156 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5162 | 16 | — | 0100-giac-1.js |
| casSigned | 5181 | 9 | — | 0100-giac-1.js |
| casTry | 5191 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5339 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5362 | 65 | — | 0100-giac-1.js |
| whyNone | 5428 | 6 | — | 0100-giac-1.js |
| topArgs | 5435 | 10 | — | 0100-giac-1.js |
| orderNote | 5447 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5450 | 1 | — | 0100-giac-1.js |
| engineForm | 5451 | 1 | — | 0100-giac-1.js |
| exactAgain | 5462 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5473 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5511 | 15 | — | 0100-giac-1.js |
| quantityName | 5526 | 1 | — | 0100-giac-1.js |
| dimText | 5528 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5540 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5550 | 11 | — | 0100-giac-1.js |
| targetOf | 5562 | 19 | — | 0100-giac-1.js |
| dimSum | 5582 | 1 | — | 0100-giac-1.js |
| powersOf | 5583 | 1 | — | 0100-giac-1.js |
| sourceOf | 5585 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5604 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5605 | 1 | — | 0100-giac-1.js |
| otherKind | 5606 | 1 | — | 0100-giac-1.js |
| nearKind | 5609 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5667 | 25 | — | 0100-giac-1.js |
| showPreview | 5700 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5712 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5713 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5714 | 39 | — | 0100-giac-1.js |
| inchHint | 5756 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5770 | 1 | — | 0100-giac-1.js |
| symbolNote | 5773 | 21 | — | 0100-giac-1.js |
| inNote | 5795 | 4 | — | 0100-giac-1.js |
| inchNote | 5799 | 10 | — | 0100-giac-1.js |
| cutMessage | 5810 | 6 | — | 0100-giac-1.js |
| STARTING | 5817 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5832 | 1 | — | 0100-giac-1.js |
| fieldStep | 5833 | 1 | — | 0100-giac-1.js |
| later | 5834 | 1 | — | 0100-giac-1.js |
| waits | 5835 | 1 | — | 0100-giac-1.js |
| commit | 5856 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5875 | 5 | — | 0100-giac-1.js |
| unanswered | 5882 | 7 | — | 0100-giac-1.js |
| exactCame | 5892 | 3 | — | 0100-giac-1.js |
| commitWork | 5895 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6180 | 1 | — | 0100-giac-1.js |
| keptStale | 6181 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6185 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6189 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6200 | 11 | — | 0100-giac-1.js |
| keepLine | 6211 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6252 | 20 | — | 0100-giac-1.js |
| releaseKept | 6274 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6306 | 1 | — | 0100-giac-1.js |
| keptCut | 6313 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6364 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6389 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6422 | 16 | — | 0100-giac-1.js |
| definitionKept | 6440 | 23 | — | 0100-giac-1.js |
| definitionMade | 6463 | 11 | — | 0100-giac-1.js |
| setInput | 6474 | 12 | — | 0100-giac-1.js |
| hasAns | 6492 | 1 | — | 0110-giac-2.js |
| ansResolved | 6493 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6514 | 7 | — | 0110-giac-2.js |
| announce | 6546 | 7 | — | 0110-giac-2.js |
| formBoxes | 6579 | 1 | — | 0110-giac-2.js |
| cfRow | 6581 | 1 | — | 0110-giac-2.js |
| cfCol | 6582 | 1 | — | 0110-giac-2.js |
| cfOp | 6583 | 1 | — | 0110-giac-2.js |
| cfBig | 6584 | 1 | — | 0110-giac-2.js |
| cfT | 6585 | 1 | — | 0110-giac-2.js |
| cfLbl | 6586 | 1 | — | 0110-giac-2.js |
| textWidth | 6686 | 1 | — | 0110-giac-2.js |
| cfTeX | 6688 | 1 | — | 0110-giac-2.js |
| renderTeX | 6689 | 4 | — | 0110-giac-2.js |
| scanBox | 6697 | 11 | — | 0110-giac-2.js |
| boxText | 6709 | 5 | — | 0110-giac-2.js |
| asUnknown | 6717 | 5 | — | 0110-giac-2.js |
| formUnknown | 6725 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6727 | 9 | — | 0110-giac-2.js |
| formVar | 6737 | 5 | — | 0110-giac-2.js |
| formValue | 6742 | 10 | — | 0110-giac-2.js |
| eqNames | 6753 | 4 | — | 0110-giac-2.js |
| countEq | 6757 | 1 | — | 0110-giac-2.js |
| formProblems | 6759 | 36 | — | 0110-giac-2.js |
| formMissing | 6796 | 9 | — | 0110-giac-2.js |
| openForm | 6806 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6929 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6991 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7015 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7065 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7069 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7104 | 7 | — | 0110-giac-2.js |
| showCellPos | 7111 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7116 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7145 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7155 | 1 | — | 0110-giac-2.js |
| buildEquations | 7156 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7190 | 2 | — | 0110-giac-2.js |
| removeEquation | 7192 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7203 | 6 | — | 0110-giac-2.js |
| eqSide | 7210 | 5 | — | 0110-giac-2.js |
| solveExpr | 7215 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7229 | 4 | — | 0110-giac-2.js |
| closeForm | 7233 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7245 | 4 | — | 0110-giac-2.js |
| focusBox | 7252 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7261 | 11 | — | 0110-giac-2.js |
| formEnter | 7275 | 17 | — | 0110-giac-2.js |
| formChanged | 7292 | 68 | — | 0110-giac-2.js |
| revealResult | 7364 | 14 | — | 0110-giac-2.js |
| formInsert | 7379 | 17 | — | 0110-giac-2.js |
| formCalculate | 7396 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7429 | 8 | — | 0110-giac-2.js |
| formRestore | 7437 | 8 | — | 0110-giac-2.js |
| formRemember | 7446 | 19 | — | 0110-giac-2.js |
| keepDraft | 7468 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7473 | 5 | — | 0110-giac-2.js |
| formStep | 7479 | 14 | — | 0110-giac-2.js |
| formClear | 7493 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7504 | 23 | — | 0110-giac-2.js |
| matrixCells | 7528 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7538 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7551 | 8 | — | 0110-giac-2.js |
| tableIn | 7568 | 18 | — | 0110-giac-2.js |
| splitRow | 7586 | 1 | — | 0110-giac-2.js |
| pasteValue | 7602 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7610 | 10 | — | 0110-giac-2.js |
| pastedValues | 7621 | 7 | — | 0110-giac-2.js |
| pastedCells | 7629 | 8 | — | 0110-giac-2.js |
| pasteText | 7639 | 6 | — | 0110-giac-2.js |
| clipApi | 7648 | 1 | — | 0110-giac-2.js |
| clipShow | 7651 | 4 | — | 0110-giac-2.js |
| clipLook | 7655 | 8 | — | 0110-giac-2.js |
| clipPaste | 7663 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7676 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7745 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7754 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7783 | 27 | — | 0110-giac-2.js |
| parseBlock | 7811 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7825 | 21 | — | 0110-giac-2.js |
| formPaste | 7846 | 28 | — | 0110-giac-2.js |
| splitTop | 7876 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7887 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7930 | 9 | — | 0110-giac-2.js |
| hasX | 7945 | 1 | — | 0110-giac-2.js |
| r6 | 7946 | 1 | — | 0110-giac-2.js |
| eqVars | 7947 | 4 | — | 0110-giac-2.js |
| formGraphable | 7951 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7971 | 12 | — | 0110-giac-2.js |
| around | 7983 | 1 | — | 0110-giac-2.js |
| pairText | 7985 | 1 | — | 0110-giac-2.js |
| formGraph | 7986 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8070 | 11 | — | 0120-giac-3.js |
| plotSystem | 8082 | 15 | — | 0120-giac-3.js |
| matrixRows | 8108 | 15 | — | 0120-giac-3.js |
| graphRoute | 8123 | 39 | — | 0120-giac-3.js |
| graphOf | 8162 | 23 | — | 0120-giac-3.js |
| graphLabel | 8186 | 2 | — | 0120-giac-3.js |
| plottable | 8193 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8202 | 1 | — | 0120-giac-3.js |
| beforeClose | 8204 | 4 | — | 0120-giac-3.js |
| selectBox | 8210 | 17 | — | 0120-giac-3.js |
| firstPart | 8229 | 1 | — | 0120-giac-3.js |
| referenceParts | 8243 | 1 | — | 0120-giac-3.js |
| referenceText | 8244 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8245 | 1 | — | 0120-giac-3.js |
| lineRefs | 8247 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8248 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8275 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8297 | 1 | — | 0120-giac-3.js |
| asValue | 8300 | 1 | — | 0120-giac-3.js |
| refsPut | 8302 | 23 | — | 0120-giac-3.js |
| putAns | 8331 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8342 | 1 | — | 0120-giac-3.js |
| isOwnName | 8353 | 1 | — | 0120-giac-3.js |
| ansApart | 8354 | 1 | — | 0120-giac-3.js |
| ansFixed | 8355 | 12 | — | 0120-giac-3.js |
| ansNot | 8367 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8381 | 1 | — | 0120-giac-3.js |
| hasConstant | 8414 | 4 | — | 0120-giac-3.js |
| rowValue | 8419 | 9 | — | 0120-giac-3.js |
| wrapValue | 8433 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8436 | 7 | — | 0120-giac-3.js |
| roundHowText | 8444 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8450 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8456 | 1 | — | 0120-giac-3.js |
| sureZeros | 8461 | 6 | — | 0120-giac-3.js |
| endsOf | 8468 | 4 | — | 0120-giac-3.js |
| farFrom | 8473 | 8 | — | 0120-giac-3.js |
| halfUlp | 8482 | 1 | — | 0120-giac-3.js |
| keptValue | 8490 | 11 | — | 0120-giac-3.js |
| applyUnc | 8503 | 1 | — | 0120-giac-3.js |
| settlePM | 8508 | 1 | — | 0120-giac-3.js |
| settleUnc | 8513 | 24 | — | 0120-giac-3.js |
| pmRight | 8554 | 1 | — | 0120-giac-3.js |
| lossKind | 8555 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8570 | 1 | — | 0120-giac-3.js |
| lossFound | 8574 | 18 | — | 0120-giac-3.js |
| settleLoss | 8594 | 35 | — | 0120-giac-3.js |
| lossPreview | 8631 | 6 | — | 0120-giac-3.js |
| decParts | 8639 | 1 | — | 0120-giac-3.js |
| sigDigits | 8641 | 1 | — | 0120-giac-3.js |
| roundSig | 8643 | 1 | — | 0120-giac-3.js |
| decAgree | 8645 | 1 | — | 0120-giac-3.js |
| curPrecision | 8647 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8651 | 1 | — | 0120-giac-3.js |
| ansBack | 8667 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8685 | 1 | — | 0120-giac-3.js |
| bigGet | 8691 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8694 | 1 | — | 0120-giac-3.js |
| bigTried | 8695 | 1 | — | 0120-giac-3.js |
| hpGet | 8696 | 1 | — | 0120-giac-3.js |
| selUnc | 8700 | 5 | — | 0120-giac-3.js |
| lineUsable | 8706 | 1 | — | 0120-giac-3.js |
| refApprox | 8708 | 7 | — | 0120-giac-3.js |
| refineRefs | 8719 | 36 | — | 0120-giac-3.js |
| askExact | 8765 | 8 | — | 0120-giac-3.js |
| askValue | 8773 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8789 | 23 | — | 0120-giac-3.js |
| knowSure | 8814 | 26 | — | 0120-giac-3.js |
| sureRefs | 8841 | 6 | — | 0120-giac-3.js |
| lineAgain | 8852 | 1 | — | 0120-giac-3.js |
| ungrouped | 8853 | 1 | — | 0120-giac-3.js |
| bigExact | 8854 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8895 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8907 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8913 | 4 | — | 0120-giac-3.js |
| insertResult | 8918 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8957 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8966 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8968 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8974 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8975 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8983 | 1 | — | 0120-giac-3.js |
| renderHistory | 8991 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9030 | 6 | — | 0120-giac-3.js |
| drawOlder | 9036 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9054 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9058 | 12 | — | 0120-giac-3.js |
| historyItem | 9071 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9134 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9160 | 16 | — | 0120-giac-3.js |
| oneItems | 9183 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9184 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9185 | 11 | — | 0120-giac-3.js |
| oneLines | 9196 | 14 | — | 0120-giac-3.js |
| edgeFade | 9212 | 6 | — | 0120-giac-3.js |
| fadeSel | 9222 | 1 | — | 0120-giac-3.js |
| fadesIn | 9223 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9236 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9249 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9280 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9332 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9333 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9341 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9376 | 1 | — | 0120-giac-3.js |
| historyMenu | 9377 | 93 | — | 0120-giac-3.js |
| functionOfX | 9472 | 8 | — | 0120-giac-3.js |
| outerParens | 9481 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9496 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9555 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9565 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9577 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9592 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9597 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9610 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9612 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9625 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9628 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9649 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9655 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9656 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9663 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9693 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9694 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9698 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9716 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9834 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9882 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10073 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10135 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10170 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10191 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11305 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11319 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11322 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11328 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11329 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11346 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11351 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11363 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11373 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11435 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11475 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11608 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11650 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11657 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11658 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11670 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11671 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11672 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11673 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11679 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11705 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11719 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11726 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11742 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11811 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11853 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11862 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11871 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11880 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11890 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11906 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11914 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11920 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11936 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11941 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11953 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11954 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11956 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11959 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11965 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11978 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11979 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11981 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11988 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12009 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12020 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12031 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12052 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12062 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12072 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12079 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12087 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12088 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12137 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12141 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12151 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12200 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12218 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12219 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12220 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12221 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12224 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12229 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12236 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12239 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12252 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12254 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12265 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12273 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12301 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12303 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12317 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12333 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12367 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12381 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12388 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12389 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12401 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12406 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12568 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12578 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12596 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12605 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12626 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12632 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12653 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12659 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12669 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12684 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12717 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12722 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12761 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12791 | 4 | — | 0150-a-line-of-the.js |
| layers | 12795 | 17 | — | 0150-a-line-of-the.js |
| panel | 12814 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12859 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12934 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12965 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12982 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13033 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13063 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13090 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13095 | 14 | — | 0160-examples.js |
| runStarter | 13109 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13119 | 1 | — | 0160-examples.js |
| useExample | 13261 | 4 | — | 0160-examples.js |
| openExamples | 13265 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13301 | 8 | — | 0170-catalogs.js |
| readCatalog | 13316 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13382 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13390 | 7 | — | 0170-catalogs.js |
| catName | 13438 | 1 | — | 0170-catalogs.js |
| openCatalog | 13608 | 67 | — | 0170-catalogs.js |
| localName | 13680 | 8 | — | 0170-catalogs.js |
| catalogRow | 13688 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13728 | 6 | — | 0170-catalogs.js |
| argSep | 13736 | 1 | — | 0170-catalogs.js |
| syntaxText | 13737 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13748 | 4 | — | 0170-catalogs.js |
| useItem | 13752 | 5 | — | 0170-catalogs.js |
| unitText | 13795 | 5 | — | 0170-catalogs.js |
| loadSugData | 13800 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13807 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13835 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13851 | 15 | — | 0170-catalogs.js |
| unitsIn | 13868 | 14 | — | 0170-catalogs.js |
| unitNote | 13882 | 1 | — | 0170-catalogs.js |
| conversionChips | 13922 | 13 | — | 0170-catalogs.js |
| nameChips | 13937 | 40 | — | 0170-catalogs.js |
| unitCategory | 13978 | 4 | — | 0170-catalogs.js |
| showSuggest | 13982 | 11 | — | 0170-catalogs.js |
| applySuggest | 13994 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14021 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14063 | 62 | — | 0170-catalogs.js |
| argContext | 14131 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14149 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14186 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14218 | 1 | — | 0180-plot.js |
| topParts | 14220 | 12 | — | 0180-plot.js |
| topEquals | 14233 | 9 | — | 0180-plot.js |
| polarText | 14243 | 1 | — | 0180-plot.js |
| lineItems | 14245 | 28 | — | 0180-plot.js |
| equal2dKey | 14277 | 1 | — | 0180-plot.js |
| equal2dFor | 14278 | 9 | — | 0180-plot.js |
| plotItems | 14287 | 7 | — | 0180-plot.js |
| itemDefines | 14297 | 1 | — | 0180-plot.js |
| boxKind | 14312 | 1 | — | 0180-plot.js |
| tRange | 14314 | 1 | — | 0180-plot.js |
| sampleCurve | 14316 | 28 | — | 0180-plot.js |
| marchCells | 14346 | 48 | — | 0180-plot.js |
| gridAxis | 14394 | 1 | — | 0180-plot.js |
| computeImplicit | 14396 | 50 | — | 0180-plot.js |
| implicitWindow | 14447 | 8 | — | 0180-plot.js |
| shownExpr | 14458 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14470 | 1 | — | 0190-sliders.js |
| fkLetters | 14473 | 4 | — | 0190-sliders.js |
| sliderLetters | 14477 | 10 | — | 0190-sliders.js |
| withSliders | 14488 | 4 | — | 0190-sliders.js |
| sliderOf | 14495 | 9 | — | 0190-sliders.js |
| sliderSet | 14504 | 5 | — | 0190-sliders.js |
| sliderValues | 14509 | 5 | — | 0190-sliders.js |
| sliderShown | 14514 | 1 | — | 0190-sliders.js |
| sliderBox | 14517 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14645 | 22 | — | 0190-sliders.js |
| sliderGif | 14669 | 39 | — | 0190-sliders.js |
| frameWithBand | 14709 | 12 | — | 0190-sliders.js |
| closedCurve | 14723 | 6 | — | 0190-sliders.js |
| selfCrossings | 14735 | 35 | — | 0190-sliders.js |
| crossesItself | 14770 | 40 | — | 0190-sliders.js |
| polarCover | 14819 | 42 | — | 0190-sliders.js |
| overlapShare | 14861 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14901 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14932 | 1 | — | 0190-sliders.js |
| curveValue | 14933 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14954 | 23 | — | 0190-sliders.js |
| computeCurves | 14977 | 12 | — | 0190-sliders.js |
| curvesBox | 14990 | 8 | — | 0190-sliders.js |
| drawCurves | 14998 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15018 | 10 | — | 0190-sliders.js |
| openPlot | 15028 | 213 | — | 0190-sliders.js |
| openPlotWith | 15249 | 30 | — | 0190-sliders.js |
| askEngine | 15284 | 4 | — | 0190-sliders.js |
| askNumber | 15293 | 4 | — | 0190-sliders.js |
| askText | 15299 | 1 | — | 0190-sliders.js |
| withoutC | 15303 | 8 | — | 0190-sliders.js |
| applyPending | 15312 | 45 | — | 0190-sliders.js |
| compute | 15357 | 98 | — | 0190-sliders.js |
| autoView | 15455 | 50 | — | 0190-sliders.js |
| ctlRoom | 15506 | 4 | — | 0190-sliders.js |
| withoutRoom | 15511 | 5 | — | 0190-sliders.js |
| gifRoom | 15517 | 5 | — | 0190-sliders.js |
| niceStep | 15522 | 6 | — | 0190-sliders.js |
| fmt | 15529 | 7 | — | 0190-sliders.js |
| gridValues | 15538 | 8 | — | 0190-sliders.js |
| viewOk | 15547 | 4 | — | 0190-sliders.js |
| draw | 15551 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15662 | 27 | — | 0190-sliders.js |
| shortValue | 15691 | 10 | — | 0190-sliders.js |
| zoom | 15701 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15732 | 134 | — | 0190-sliders.js |
| showPoint | 15866 | 22 | — | 0190-sliders.js |
| setItems | 15889 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15921 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15969 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15970 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15975 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15991 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15995 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15996 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16011 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16040 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16054 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16079 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16141 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16146 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16147 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16149 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16153 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16165 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16179 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16185 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16194 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16220 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16238 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16262 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16274 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16288 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16296 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16316 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16339 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16347 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16349 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16363 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16391 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16397 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16421 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16441 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16464 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16470 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16477 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16499 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16530 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16536 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16546 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16578 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16598 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16600 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16610 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16628 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16636 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16643 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16660 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16672 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16685 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16687 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16692 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16698 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16699 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16701 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16702 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16709 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16719 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16727 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16779 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16800 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16805 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16813 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16828 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16860 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16929 | 65 | — | 0230-area.js |
| syncAreaBox | 16995 | 8 | — | 0230-area.js |
| setAreaOpen | 17005 | 11 | — | 0230-area.js |
| revToggled | 17018 | 11 | — | 0230-area.js |
| revFailed | 17037 | 6 | — | 0230-area.js |
| revLit | 17043 | 1 | — | 0230-area.js |
| revTo3d | 17044 | 25 | — | 0230-area.js |
| revHint | 17071 | 13 | — | 0230-area.js |
| revReady | 17086 | 7 | — | 0230-area.js |
| buildShapes | 17097 | 27 | — | 0230-area.js |
| buildShapes2d | 17124 | 1 | — | 0230-area.js |
| drawShape2d | 17127 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17139 | 23 | — | 0230-area.js |
| areaG | 17162 | 1 | — | 0230-area.js |
| areaTyped | 17166 | 1 | — | 0230-area.js |
| areaPairChanged | 17167 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17239 | 16 | — | 0230-area.js |
| findCrossings | 17259 | 44 | — | 0230-area.js |
| crossingsOver | 17306 | 12 | — | 0230-area.js |
| short | 17319 | 1 | — | 0230-area.js |
| splitRoots | 17321 | 8 | — | 0230-area.js |
| computeArea | 17332 | 12 | — | 0230-area.js |
| areaNotDrawn | 17345 | 10 | — | 0230-area.js |
| areaKey | 17356 | 4 | — | 0230-area.js |
| showAreaMode | 17360 | 7 | — | 0230-area.js |
| setAreaMode | 17367 | 11 | — | 0230-area.js |
| revealArea | 17379 | 9 | — | 0230-area.js |
| computeAreaOnly | 17389 | 95 | — | 0230-area.js |
| seriesY | 17486 | 11 | — | 0230-area.js |
| drawArea | 17497 | 88 | — | 0230-area.js |
| fmtK | 17586 | 5 | — | 0230-area.js |
| revState | 17592 | 4 | — | 0230-area.js |
| revUndoable | 17596 | 12 | — | 0230-area.js |
| revRestore | 17608 | 7 | — | 0230-area.js |
| revOpen | 17616 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17635 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17636 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17638 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17643 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17655 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17658 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17671 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17686 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17735 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17742 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17749 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17760 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17783 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17804 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17818 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17828 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17832 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17887 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17889 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18035 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18062 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18153 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18299 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18331 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18344 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18360 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18361 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18363 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18375 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18388 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18395 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18399 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18410 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18616 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18633 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18799 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18817 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18820 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18844 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18864 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18871 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18896 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18909 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18975 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19088 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19123 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19136 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19166 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19188 | 1 | — | 0260-volume.js |
| shapeTo3d | 19190 | 7 | — | 0260-volume.js |
| buildVolume3d | 19197 | 146 | — | 0260-volume.js |
| volumeAuto | 19345 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19357 | 7 | — | 0260-volume.js |
| drawSphere | 19366 | 26 | — | 0260-volume.js |
| clearVolume | 19393 | 8 | — | 0260-volume.js |
| setVolumeShade | 19403 | 15 | — | 0260-volume.js |
| solidNow | 19426 | 7 | — | 0260-volume.js |
| showSolidValues | 19433 | 17 | — | 0260-volume.js |
| solidRefresh | 19451 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19456 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19463 | 30 | — | 0260-volume.js |
| volumeSetup | 19494 | 10 | — | 0260-volume.js |
| realRegion | 19514 | 10 | — | 0260-volume.js |
| findRealRegion | 19524 | 58 | — | 0260-volume.js |
| signChanges | 19583 | 9 | — | 0260-volume.js |
| polar | 19592 | 1 | — | 0260-volume.js |
| regionExpr | 19595 | 6 | — | 0260-volume.js |
| regionNumeric | 19603 | 10 | — | 0260-volume.js |
| regionDigits | 19614 | 1 | — | 0260-volume.js |
| regionExact | 19620 | 1 | — | 0260-volume.js |
| regionIntegral | 19623 | 8 | — | 0260-volume.js |
| aboutValue | 19632 | 1 | — | 0260-volume.js |
| computeVolume | 19635 | 32 | — | 0260-volume.js |
| encOffer | 19670 | 9 | — | 0260-volume.js |
| computeSurface | 19681 | 71 | — | 0260-volume.js |
| encD | 19775 | 1 | — | 0260-volume.js |
| encGrid | 19777 | 5 | — | 0260-volume.js |
| encParts | 19783 | 22 | — | 0260-volume.js |
| encEdge | 19807 | 14 | — | 0260-volume.js |
| nearSimples | 19822 | 12 | — | 0260-volume.js |
| nearSimple | 19834 | 1 | — | 0260-volume.js |
| shiftSq | 19836 | 1 | — | 0260-volume.js |
| encValues | 19838 | 1 | — | 0260-volume.js |
| encRound | 19840 | 39 | — | 0260-volume.js |
| encRect | 19881 | 33 | — | 0260-volume.js |
| encSum | 19916 | 28 | — | 0260-volume.js |
| encNumeric | 19946 | 6 | — | 0260-volume.js |
| encText | 19953 | 12 | — | 0260-volume.js |
| encExpr | 19967 | 13 | — | 0260-volume.js |
| encIntegral | 19982 | 20 | — | 0260-volume.js |
| encRegion | 20005 | 34 | — | 0260-volume.js |
| computeEnclosed | 20040 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20130 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20131 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20144 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20156 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20177 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20179 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20279 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20352 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20369 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20369 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20371 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20379 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20394 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20402 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20408 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20443 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20453 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20465 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20549 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20555 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20564 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20643 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20645 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20654 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20679 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20710 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20776 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20796 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20809 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20820 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20821 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20827 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20885 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20886 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20886 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20887 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20888 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20889 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20890 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20927 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20942 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20948 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20972 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20981 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21016 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21023 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21026 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21033 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21051 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21058 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21086 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21092 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21093 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21283 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21296 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21346 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21354 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21370 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21404 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21422 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21423 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21430 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21436 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21448 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21453 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21468 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21487 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21508 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21558 | 10 | — | 0290-3d-plot-1.js |
| labText | 21569 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21572 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21573 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21584 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21599 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21604 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21623 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21638 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21667 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21669 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21671 | 1 | — | 0290-3d-plot-1.js |
| digits | 21673 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21683 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21687 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21694 | 29 | — | 0290-3d-plot-1.js |
| digText | 21724 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21733 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21735 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21737 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21741 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21753 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21833 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21842 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21858 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21865 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22038 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22065 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22094 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22115 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22127 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22140 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22153 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22211 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22214 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22243 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22321 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22352 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22393 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22438 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22445 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22451 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22460 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22465 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22471 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22472 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22473 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22477 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22478 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22479 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22487 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22539 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22563 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22620 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22650 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22683 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22707 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22714 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22773 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22780 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22991 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23010 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23053 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23056 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23057 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23059 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23063 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23069 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23184 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23233 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23253 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23388 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23401 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23458 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23579 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23744 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23787 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23988 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24009 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24011 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24022 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24041 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24072 | 1 | — | 0310-3d-plot-3.js |
| pp | 24074 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24077 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24084 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24094 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24101 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24139 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24179 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24187 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24194 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24224 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24226 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24233 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24250 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24264 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24339 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24454 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24524 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24553 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24606 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24631 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24690 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24702 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24954 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24958 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25745 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25758 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25779 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25810 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26030 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26031 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26033 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26042 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26043 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26045 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26048 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26049 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26055 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26066 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26067 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26080 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26113 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26127 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26147 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26170 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26194 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26214 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26231 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26236 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26242 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26256 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26257 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26274 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26300 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26314 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26338 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26351 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26378 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26922 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26928 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26932 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26933 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26934 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26940 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26959 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27017 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27021 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27027 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27035 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27048 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27253 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27310 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27313 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27316 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27317 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27318 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27344 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27351 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27363 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27372 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27392 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27415 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27421 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27425 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27444 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27482 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27526 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27560 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27562 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27563 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27569 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27571 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27583 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27596 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27608 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27619 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27638 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27651 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27673 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27680 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27692 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27697 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27742 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27770 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27785 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27833 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28081 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28106 | 14 | — | 0380-user-definitions.js |
| noteNames | 28121 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28140 | 8 | — | 0380-user-definitions.js |
| noArgument | 28149 | 1 | — | 0380-user-definitions.js |
| savedForm | 28151 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28156 | 30 | — | 0380-user-definitions.js |
| renameDef | 28190 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28201 | 5 | — | 0380-user-definitions.js |
| defsNow | 28239 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28245 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28261 | 1 | — | 0380-user-definitions.js |
| openDefs | 28262 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28417 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28425 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28444 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28472 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28482 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28483 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28492 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28503 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28513 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28557 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28578 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28590 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28603 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28616 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28617 | 28 | — | 0400-history-search-selection.js |
| selKey | 28650 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28651 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28675 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28700 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28708 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28737 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28744 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28758 | 15 | — | 0400-history-search-selection.js |
| selMore | 28773 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28846 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28851 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28863 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28864 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28880 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28889 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28919 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28933 | 7 | — | 0410-memory-keys.js |
| showMemory | 28940 | 12 | — | 0410-memory-keys.js |
| memOp | 28958 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28978 | 1 | — | 0410-memory-keys.js |
| memRecall | 28987 | 3 | — | 0410-memory-keys.js |
| memAdd | 28992 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29062 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29077 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29094 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29099 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29116 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29126 | 5 | — | 0420-what-is-new.js |
| CARDS | 29133 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29141 | 5 | — | 0420-what-is-new.js |
| closeNews | 29148 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29149 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29193 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29216 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29217 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29220 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29231 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29233 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29261 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29267 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29275 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29280 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29289 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29339 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29341 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29357 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29367 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29377 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29385 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29387 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29408 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29430 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29448 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29457 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29474 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29477 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29483 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29492 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29502 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29513 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29538 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29542 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29549 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29570 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29571 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29585 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29591 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29597 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29612 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29716 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29723 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29751 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29757 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29766 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29773 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29780 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29786 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29791 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29796 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29797 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29798 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29807 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29812 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29823 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29830 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29854 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29857 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29874 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29905 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29915 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29920 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29923 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29926 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29930 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29941 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29960 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30182 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30199 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30201 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30209 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30213 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30220 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30229 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30236 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30243 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30266 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30267 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30271 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30283 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30297 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30359 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30392 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30479 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30492 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30529 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30531 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30533 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30536 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30543 | 1 | — | 0440-everyday-calculations.js |
| grown | 30546 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30548 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30627 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30629 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30668 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30675 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30677 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30678 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30680 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30680 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30682 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30684 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30687 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30694 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30699 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30712 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30717 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30721 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30780 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30790 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30800 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30898 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30972 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31021 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31098 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31142 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31152 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31212 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31219 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31221 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31241 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31242 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31243 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31245 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31248 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31249 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31295 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31310 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31314 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31320 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31326 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31373 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31389 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31391 | 5 | — | 0460-statistics-1.js |
| statNum | 31397 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31412 | 5 | — | 0460-statistics-1.js |
| statVal | 31421 | 4 | — | 0460-statistics-1.js |
| statPlain | 31433 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31444 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31456 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31468 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31481 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31488 | 4 | — | 0460-statistics-1.js |
| statMedian | 31498 | 1 | — | 0460-statistics-1.js |
| statSum | 31502 | 5 | — | 0460-statistics-1.js |
| statOne | 31508 | 17 | — | 0460-statistics-1.js |
| allSame | 31528 | 1 | — | 0460-statistics-1.js |
| statLine | 31531 | 17 | — | 0460-statistics-1.js |
| statR2 | 31550 | 10 | — | 0460-statistics-1.js |
| statModels | 31561 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31678 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31692 | 1 | — | 0460-statistics-1.js |
| notePut | 31693 | 1 | — | 0460-statistics-1.js |
| noteSum | 31694 | 1 | — | 0460-statistics-1.js |
| cellPut | 31697 | 1 | — | 0460-statistics-1.js |
| cellSum | 31698 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31699 | 21 | — | 0460-statistics-1.js |
| slipKey | 31748 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31750 | 155 | — | 0460-statistics-1.js |
| importDecode | 31922 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31940 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31961 | 7 | — | 0460-statistics-1.js |
| importParse | 31969 | 33 | — | 0460-statistics-1.js |
| importFailText | 32002 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32016 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32031 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32107 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32131 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32137 | 2 | — | 0460-statistics-1.js |
| noteWord | 32141 | 1 | — | 0460-statistics-1.js |
| noteUses | 32143 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32157 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32847 | 9 | — | 0470-statistics-2.js |
| DISTS | 32857 | 7 | — | 0470-statistics-2.js |
| distCheck | 32866 | 7 | — | 0470-statistics-2.js |
| distPdf | 32874 | 14 | — | 0470-statistics-2.js |
| distMoments | 32909 | 7 | — | 0470-statistics-2.js |
| distRange | 32916 | 8 | — | 0470-statistics-2.js |
| distExpr | 32930 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32945 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32965 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33008 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33036 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33052 | 8 | — | 0470-statistics-2.js |
| tickNum | 33060 | 1 | — | 0470-statistics-2.js |
| binStep | 33064 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33075 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33077 | 1 | — | 0470-statistics-2.js |
| statsNow | 33083 | 1 | — | 0470-statistics-2.js |
| statsWith | 33090 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33102 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33125 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33139 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33893 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33899 | 5 | — | 0470-statistics-2.js |
| unitKind | 33917 | 1 | — | 0470-statistics-2.js |
| convUnits | 33920 | 1 | — | 0470-statistics-2.js |
| unitShort | 33922 | 1 | — | 0470-statistics-2.js |
| unitName | 33924 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33926 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33927 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33929 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33931 | 4 | — | 0470-statistics-2.js |
| plainText | 33941 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33943 | 6 | — | 0470-statistics-2.js |
| currencySign | 33950 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33957 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33963 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33965 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33968 | 1 | — | 0470-statistics-2.js |
| unitParts | 33970 | 13 | — | 0470-statistics-2.js |
| unitWords | 33984 | 1 | — | 0470-statistics-2.js |
| unitFind | 33986 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34008 | 33 | — | 0470-statistics-2.js |
| openConverter | 34043 | 5 | — | 0470-statistics-2.js |
| convertPane | 34055 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34062 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34524 | 6 | — | 0480-tools-1.js |
| toolTexts | 34535 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34548 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34557 | 4 | — | 0480-tools-1.js |
| toolMoment | 34566 | 1 | — | 0480-tools-1.js |
| toolCopy | 34567 | 1 | — | 0480-tools-1.js |
| toolKeep | 34568 | 1 | — | 0480-tools-1.js |
| toolMemo | 34570 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34571 | 1 | — | 0480-tools-1.js |
| itApi | 34572 | 8 | — | 0480-tools-1.js |
| loadCAD | 34581 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34587 | 4 | — | 0480-tools-1.js |
| cadApi | 34591 | 12 | — | 0480-tools-1.js |
| openCAD | 34603 | 4 | — | 0480-tools-1.js |
| pickCad | 34609 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34634 | 8 | — | 0480-tools-1.js |
| cadArrived | 34642 | 26 | — | 0480-tools-1.js |
| loadAR | 34669 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34672 | 4 | — | 0480-tools-1.js |
| arApi | 34678 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34685 | 3 | — | 0480-tools-1.js |
| loadTech | 34691 | 4 | — | 0480-tools-1.js |
| jsonOf | 34695 | 1 | — | 0480-tools-1.js |
| techApi | 34696 | 23 | — | 0480-tools-1.js |
| openTech | 34719 | 3 | — | 0480-tools-1.js |
| openToolLine | 34723 | 1 | — | 0480-tools-1.js |
| itKindOf | 34728 | 17 | — | 0480-tools-1.js |
| itWork | 34745 | 4 | — | 0480-tools-1.js |
| itPreview | 34750 | 8 | — | 0480-tools-1.js |
| itCommit | 34759 | 13 | — | 0480-tools-1.js |
| updateItBand | 34775 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34791 | 3 | — | 0480-tools-1.js |
| useTool | 34794 | 12 | — | 0480-tools-1.js |
| toolRow | 34806 | 5 | — | 0480-tools-1.js |
| openTools | 34812 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34880 | 2 | — | 0480-tools-1.js |
| PV | 34883 | 23 | — | 0480-tools-1.js |
| PHYS | 34908 | 146 | — | 0480-tools-1.js |
| typedSig | 35056 | 8 | — | 0480-tools-1.js |
| sigRound | 35068 | 17 | — | 0480-tools-1.js |
| unitShow | 35086 | 1 | — | 0480-tools-1.js |
| supNum | 35087 | 1 | — | 0480-tools-1.js |
| unitDim | 35090 | 8 | — | 0480-tools-1.js |
| closedExpr | 35101 | 1 | — | 0480-tools-1.js |
| physValue | 35102 | 16 | — | 0480-tools-1.js |
| physParse | 35119 | 6 | — | 0480-tools-1.js |
| physAsk | 35138 | 1 | — | 0480-tools-1.js |
| physGate | 35140 | 21 | — | 0480-tools-1.js |
| physSolve | 35161 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35213 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35410 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35411 | 1 | — | 0480-tools-1.js |
| prRng | 35414 | 5 | — | 0480-tools-1.js |
| prGcd | 35419 | 1 | — | 0480-tools-1.js |
| prQ | 35420 | 1 | — | 0480-tools-1.js |
| prQtext | 35421 | 1 | — | 0480-tools-1.js |
| prPoly | 35424 | 9 | — | 0480-tools-1.js |
| prMake | 35434 | 75 | — | 0480-tools-1.js |
| prSteps | 35510 | 1 | — | 0480-tools-1.js |
| prAsk | 35511 | 6 | — | 0480-tools-1.js |
| prAnswer | 35518 | 8 | — | 0480-tools-1.js |
| prParts | 35527 | 7 | — | 0480-tools-1.js |
| prJudge | 35535 | 23 | — | 0480-tools-1.js |
| prHint | 35559 | 11 | — | 0480-tools-1.js |
| prRedo | 35570 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35571 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35572 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35576 | 2 | — | 0480-tools-1.js |
| prIsIT | 35578 | 1 | — | 0480-tools-1.js |
| prSub | 35579 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35580 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35581 | 76 | — | 0480-tools-1.js |
| prAskIT | 35657 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35683 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35695 | 18 | — | 0480-tools-1.js |
| prHintIT | 35714 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35742 | 32 | — | 0480-tools-1.js |
| itGoName | 35890 | 6 | — | 0490-tools-2.js |
| itGo | 35896 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35901 | 23 | — | 0490-tools-2.js |
| openITIndex | 35924 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35938 | 13 | — | 0490-tools-2.js |
| prPrint | 35951 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35961 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36071 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36155 | 1 | — | 0490-tools-2.js |
| cardOf | 36164 | 1 | — | 0490-tools-2.js |
| levelName | 36165 | 1 | — | 0490-tools-2.js |
| openLearn | 36166 | 31 | — | 0490-tools-2.js |
| cardGraph | 36198 | 37 | — | 0490-tools-2.js |
| cardExample | 36239 | 18 | — | 0490-tools-2.js |
| cardSection | 36257 | 1 | — | 0490-tools-2.js |
| symLearned | 36274 | 1 | — | 0490-tools-2.js |
| symDictInto | 36275 | 25 | — | 0490-tools-2.js |
| symExample | 36304 | 7 | — | 0490-tools-2.js |
| symSlider | 36312 | 28 | — | 0490-tools-2.js |
| openSymCard | 36341 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36368 | 33 | — | 0490-tools-2.js |
| openCard | 36402 | 35 | — | 0490-tools-2.js |
| autoArgs | 36438 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36439 | 27 | — | 0490-tools-2.js |
| keyWhere | 36470 | 8 | — | 0490-tools-2.js |
| howShown | 36478 | 1 | — | 0490-tools-2.js |
| howGo | 36479 | 1 | — | 0490-tools-2.js |
| howRow | 36480 | 9 | — | 0490-tools-2.js |
| cardForLine | 36490 | 24 | — | 0490-tools-2.js |
| cardKeys | 36515 | 1 | — | 0490-tools-2.js |
| cardHow | 36520 | 7 | — | 0490-tools-2.js |
| lsE | 36528 | 1 | — | 0490-tools-2.js |
| lsS | 36529 | 1 | — | 0490-tools-2.js |
| ownText | 36531 | 1 | — | 0490-tools-2.js |
| lessonFill | 36542 | 10 | — | 0490-tools-2.js |
| prHow | 36554 | 1 | — | 0490-tools-2.js |
| unitSheet | 36557 | 10 | — | 0490-tools-2.js |
| newestLine | 36570 | 1 | — | 0490-tools-2.js |
| openToolId | 36571 | 1 | — | 0490-tools-2.js |
| open3dTry | 36580 | 7 | — | 0490-tools-2.js |
| needLine | 36587 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36588 | 36 | — | 0490-tools-2.js |
| openAppCard | 36624 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36643 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36648 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36656 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36668 | 8 | — | 0500-lists.js |
| openLists | 36676 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36700 | 2 | — | 0510-result-actions.js |
| copyActs | 36702 | 1 | — | 0510-result-actions.js |
| valueSheet | 36703 | 6 | — | 0510-result-actions.js |
| resultSheet | 36717 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36730 | 7 | — | 0510-result-actions.js |
| keepResult | 36745 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36755 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36931 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37139 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37181 | 1 | — | 0520-settings.js |
| updateChips | 37182 | 12 | — | 0520-settings.js |
| fitBar | 37202 | 6 | — | 0520-settings.js |
| fitEntry | 37227 | 28 | — | 0520-settings.js |
| fieldInSight | 37257 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37267 | 10 | — | 0520-settings.js |
| precisionOther | 37278 | 6 | — | 0520-settings.js |
| cycle | 37284 | 7 | — | 0520-settings.js |
| quickNow | 37295 | 1 | — | 0520-settings.js |
| quickSheet | 37296 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37318 | 6 | — | 0520-settings.js |
| saveSettings | 37329 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37347 | 5 | — | 0530-about.js |
| shareApp | 37353 | 6 | — | 0530-about.js |
| sendFeedback | 37361 | 9 | — | 0530-about.js |
| openAbout | 37370 | 53 | — | 0530-about.js |
| loadLicenses | 37424 | 10 | — | 0530-about.js |
| openLicenses | 37434 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37463 | 1 | — | 0540-pro.js |
| proPrompt | 37469 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37506 | 5 | — | 0540-pro.js |
| openTerms | 37514 | 1 | — | 0540-pro.js |
| cautionLine | 37520 | 4 | — | 0540-pro.js |
| joinSentences | 37525 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37530 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37542 | 1 | — | 0540-pro.js |
| PRO_LINE | 37544 | 24 | — | 0540-pro.js |
| PRO_INFO | 37569 | 32 | — | 0540-pro.js |
| proFeatures | 37605 | 7 | — | 0540-pro.js |
| proIco | 37635 | 6 | — | 0540-pro.js |
| freeFeatures | 37642 | 6 | — | 0540-pro.js |
| openPro | 37648 | 7 | — | 0540-pro.js |
| proStrip | 37659 | 18 | — | 0540-pro.js |
| fillPro | 37677 | 78 | — | 0540-pro.js |
| buyPro | 37755 | 4 | — | 0540-pro.js |
| restorePro | 37759 | 5 | — | 0540-pro.js |
| proChanged | 37765 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37781 | 30 | — | 0550-export.js |
| plainNumber | 37816 | 4 | — | 0550-export.js |
| clearHistImport | 37828 | 4 | histImport | 0550-export.js |
| importHistory | 37832 | 6 | histImport | 0550-export.js |
| csvContext | 37853 | 6 | — | 0550-export.js |
| readContext | 37859 | 13 | — | 0550-export.js |
| mapSnapshot | 37872 | 1 | — | 0550-export.js |
| fitFormOk | 37877 | 1 | — | 0550-export.js |
| histArith | 37878 | 1 | — | 0550-export.js |
| histValueOk | 37879 | 1 | — | 0550-export.js |
| saysExact | 37882 | 1 | — | 0550-export.js |
| keptValueOk | 37883 | 1 | — | 0550-export.js |
| histDec | 37891 | 1 | — | 0550-export.js |
| histKindCell | 37899 | 1 | — | 0550-export.js |
| histValueCell | 37907 | 1 | — | 0550-export.js |
| histSolFits | 37910 | 9 | — | 0550-export.js |
| histValueFits | 37922 | 21 | — | 0550-export.js |
| histToolFromFile | 37947 | 15 | — | 0550-export.js |
| exprForm | 37966 | 1 | — | 0550-export.js |
| histKeyExpr | 37967 | 1 | — | 0550-export.js |
| histFromComma | 37969 | 7 | — | 0550-export.js |
| histFromFile | 37980 | 6 | — | 0550-export.js |
| histExprFromFile | 37989 | 4 | — | 0550-export.js |
| histMinute | 37995 | 1 | — | 0550-export.js |
| histFileSame | 38008 | 23 | — | 0550-export.js |
| histAnswerKey | 38034 | 6 | — | 0550-export.js |
| histSameLine | 38043 | 2 | — | 0550-export.js |
| renumberRead | 38049 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38064 | 6 | — | 0550-export.js |
| parseHistoryFile | 38071 | 98 | — | 0550-export.js |
| histCsvKey | 38194 | 1 | — | 0550-export.js |
| readHistoryFile | 38203 | 85 | histPinned | 0550-export.js |
| historyFileText | 38292 | 1 | — | 0550-export.js |
| exportHistory | 38295 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38319 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38324 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38332 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38342 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38348 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38357 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38375 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38405 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38428 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38440 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38451 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38489 | 7 | — | 0570-back-pause.js |
| resetKeys | 38500 | 5 | — | 0570-back-pause.js |
| resetSheet | 38505 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38530 | 12 | — | 0570-back-pause.js |
| undoReady | 38544 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38548 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38550 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38553 | 7 | — | 0570-back-pause.js |
| resetAll | 38560 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38590 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38599 | 23 | — | 0570-back-pause.js |
| defsOf | 38622 | 1 | — | 0570-back-pause.js |
| namesGone | 38624 | 10 | — | 0570-back-pause.js |
| putBackLater | 38637 | 7 | — | 0570-back-pause.js |
| lostSheet | 38646 | 10 | — | 0570-back-pause.js |
| resetUndo | 38656 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38717 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38726 | 4 | — | 0570-back-pause.js |
| plainObj | 38730 | 1 | — | 0570-back-pause.js |
| keptInner | 38732 | 1 | — | 0570-back-pause.js |
| nameOk | 38734 | 1 | — | 0570-back-pause.js |
| textOk | 38735 | 1 | — | 0570-back-pause.js |
| defVarOk | 38736 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38737 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38740 | 2 | — | 0570-back-pause.js |
| backupValue | 38743 | 57 | — | 0570-back-pause.js |
| backupCheck | 38803 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38852 | 4 | — | 0570-back-pause.js |
| utf8Size | 38877 | 10 | — | 0570-back-pause.js |
| megabytes | 38887 | 1 | — | 0570-back-pause.js |
| groupedInt | 38888 | 1 | — | 0570-back-pause.js |
| backupOver | 38890 | 35 | — | 0570-back-pause.js |
| backupData | 38926 | 24 | — | 0570-back-pause.js |
| backupExport | 38950 | 31 | — | 0570-back-pause.js |
| backupSaved | 38982 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38996 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39014 | 13 | — | 0570-back-pause.js |
| backupArrived | 39028 | 7 | — | 0570-back-pause.js |
| backupSheet | 39036 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39066 | 1 | — | 0570-back-pause.js |
| defineEach | 39068 | 13 | — | 0570-back-pause.js |
| backupApply | 39081 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39132 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39133 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39166 | 3 | — | 0580-boot.js |
| activeSkin | 39169 | 1 | — | 0580-boot.js |
| skinFace | 39171 | 6 | — | 0580-boot.js |
| openSettingAt | 39178 | 8 | — | 0580-boot.js |
| openThemes | 39187 | 5 | — | 0580-boot.js |
| closeSkinTip | 39197 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39198 | 21 | skinTip | 0580-boot.js |
| tellBars | 39222 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39232 | 7 | — | 0580-boot.js |
| addKeyHint | 39240 | 4 | — | 0580-boot.js |
| syncKeyHints | 39244 | 6 | — | 0580-boot.js |
| fitKeyHints | 39252 | 13 | — | 0580-boot.js |
| applyTheme | 39266 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39297 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39322 | 19 | — | 0580-boot.js |
| chooseLanguage | 39344 | 5 | — | 0580-boot.js |
| langAutoLabel | 39350 | 5 | — | 0580-boot.js |
| langAutoNote | 39355 | 1 | — | 0580-boot.js |
| setLanguage | 39356 | 27 | — | 0580-boot.js |
| laterScript | 39412 | 23 | — | 0580-boot.js |
| holdTaps | 39437 | 18 | — | 0580-boot.js |
| readKatex | 39456 | 19 | — | 0580-boot.js |
| afterStart | 39476 | 1 | — | 0580-boot.js |
| boot | 39477 | 34 | — | 0580-boot.js |
| startEngine | 39513 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39515 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39560 | 7 | — | 0580-boot.js |
