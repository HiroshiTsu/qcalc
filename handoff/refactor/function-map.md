# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,058、ページの関数の一番上の関数 1,841、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25124 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33507 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32502 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26559 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5979 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34432 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24868 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28014 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30248 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15148 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37364 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18574 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27229 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23953 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9974 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21257 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35592 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22946 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22029 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18797 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12519 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23745 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32095 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28455 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19361 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35283 | 146 | tools | 0480-tools-1.js |
| revShells | 18053 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18317 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5277 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15868 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12689 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2911 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11715 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2472 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28636 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9101 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28779 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32374 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 63 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13879 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39581 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5901 | 4 | 2 | commit, commitWork |
| stopping | 5901 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39646 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3721 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5901 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13200 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13879 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38264 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38886 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3721 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2472 | 6 | 1 | applyDualKeys |
| rpnKeys | 2427 | 5 | 1 | buildKeypad |
| digitsSeen | 29657 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37776 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2586 | 2 | 1 | progBand |
| rpnEl | 2786 | 2 | 1 | rpnPaint |
| previewTimer | 3721 | 2 | 1 | exprChanged |
| busyTimer | 5901 | 2 | 1 | commitWork |
| flashTimer | 6272 | 2 | 1 | flashRecorded |
| iRad | 16283 | 2 | 1 | computeCurveSolid |
| engineError | 37776 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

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
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 49 | — | 0080-elements-1.js |
| bindPress | 2317 | 25 | — | 0080-elements-1.js |
| openVarPop | 2345 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFindKey | 2393 | 1 | — | 0080-elements-1.js |
| openSymFind | 2394 | 14 | — | 0080-elements-1.js |
| symFields | 2410 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2428 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2474 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2497 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2498 | 12 | — | 0080-elements-1.js |
| setPage | 2510 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2523 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2536 | 9 | — | 0080-elements-1.js |
| progOn | 2556 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2557 | 4 | — | 0080-elements-1.js |
| progType | 2562 | 7 | — | 0080-elements-1.js |
| progInt | 2570 | 5 | — | 0080-elements-1.js |
| progParts | 2575 | 11 | — | 0080-elements-1.js |
| progBand | 2587 | 10 | progEl | 0080-elements-1.js |
| progSave | 2597 | 1 | — | 0080-elements-1.js |
| rpnClean | 2613 | 10 | — | 0080-elements-1.js |
| rpnItem | 2624 | 8 | — | 0080-elements-1.js |
| rpnLine | 2633 | 1 | — | 0080-elements-1.js |
| rpnFill | 2635 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2642 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2649 | 1 | — | 0080-elements-1.js |
| rpnSave | 2651 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2652 | 1 | — | 0080-elements-1.js |
| rpnKey | 2656 | 7 | — | 0080-elements-1.js |
| rpnArg | 2666 | 14 | — | 0080-elements-1.js |
| rpnWork | 2683 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2693 | 1 | — | 0080-elements-1.js |
| rpnTake | 2694 | 16 | — | 0080-elements-1.js |
| rpnOp | 2710 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2735 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2746 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2757 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2763 | 7 | — | 0080-elements-1.js |
| rpnShown | 2774 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2787 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2816 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2819 | 6 | — | 0080-elements-1.js |
| progRefresh | 2826 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2831 | 37 | — | 0080-elements-1.js |
| stepArrow | 2871 | 1 | — | 0080-elements-1.js |
| setExpr | 2903 | 5 | — | 0080-elements-1.js |
| nfOpts | 2912 | 1 | — | 0080-elements-1.js |
| tgt | 2916 | 1 | — | 0080-elements-1.js |
| boxed | 2916 | 1 | — | 0080-elements-1.js |
| targetChanged | 2919 | 1 | — | 0080-elements-1.js |
| boxSelected | 2921 | 1 | — | 0080-elements-1.js |
| stepOver | 2923 | 1 | — | 0080-elements-1.js |
| insert | 2924 | 41 | — | 0080-elements-1.js |
| naturalKey | 2970 | 17 | — | 0080-elements-1.js |
| naturalMove | 2989 | 11 | — | 0080-elements-1.js |
| mlOn | 3008 | 1 | — | 0080-elements-1.js |
| mlSetup | 3018 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3049 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3051 | 1 | — | 0080-elements-1.js |
| mlFromField | 3055 | 23 | — | 0080-elements-1.js |
| mlPlain | 3078 | 5 | — | 0080-elements-1.js |
| mlChanged | 3085 | 9 | — | 0080-elements-1.js |
| mlText | 3094 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3095 | 2 | — | 0080-elements-1.js |
| mlWords | 3098 | 5 | — | 0080-elements-1.js |
| mlInsert | 3104 | 15 | — | 0080-elements-1.js |
| mlAction | 3120 | 8 | — | 0080-elements-1.js |
| action | 3128 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3219 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3333 | 14 | — | 0080-elements-1.js |
| autosize | 3347 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3369 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3376 | 15 | — | 0080-elements-1.js |
| revealX | 3391 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3414 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3453 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3454 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3490 | 1 | — | 0086-key-modes.js |
| kmParen | 3492 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3498 | 5 | — | 0086-key-modes.js |
| kmBuild | 3503 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 5 | — | 0086-key-modes.js |
| kmSync | 3549 | 24 | — | 0086-key-modes.js |
| kmLeave | 3574 | 1 | — | 0086-key-modes.js |
| focusExpr | 3575 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3589 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3609 | 9 | — | 0090-elements-2.js |
| givenRead | 3625 | 61 | — | 0090-elements-2.js |
| stopped | 3687 | 1 | — | 0090-elements-2.js |
| partOnly | 3689 | 14 | — | 0090-elements-2.js |
| leftOver | 3704 | 4 | — | 0090-elements-2.js |
| normalizeField | 3711 | 7 | — | 0090-elements-2.js |
| draftNow | 3723 | 1 | — | 0090-elements-2.js |
| syncTyping | 3764 | 1 | — | 0090-elements-2.js |
| widthsNow | 3769 | 1 | — | 0090-elements-2.js |
| exprChanged | 3772 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3796 | 1 | — | 0090-elements-2.js |
| asRead | 3797 | 1 | — | 0090-elements-2.js |
| treeProblem | 3818 | 30 | — | 0090-elements-2.js |
| isOpen | 3849 | 1 | — | 0090-elements-2.js |
| updateMathView | 3853 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3886 | 9 | — | 0090-elements-2.js |
| mathMarks | 3898 | 9 | — | 0090-elements-2.js |
| naturalSource | 3913 | 8 | — | 0090-elements-2.js |
| revealAt | 3921 | 10 | — | 0090-elements-2.js |
| revealIn | 3932 | 5 | — | 0090-elements-2.js |
| inputNotes | 3983 | 72 | — | 0090-elements-2.js |
| withNotes | 4057 | 10 | — | 0090-elements-2.js |
| previewFor | 4069 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4094 | 9 | — | 0090-elements-2.js |
| previewRefs | 4106 | 9 | — | 0090-elements-2.js |
| stopPreview | 4117 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4118 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4157 | 17 | — | 0090-elements-2.js |
| resultOf | 4176 | 1 | — | 0090-elements-2.js |
| shownText | 4177 | 6 | — | 0090-elements-2.js |
| displayResult | 4183 | 7 | — | 0090-elements-2.js |
| typedAgain | 4194 | 5 | — | 0090-elements-2.js |
| copyResultText | 4199 | 5 | — | 0090-elements-2.js |
| latexOf | 4207 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4241 | 20 | — | 0090-elements-2.js |
| ungroupText | 4263 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4269 | 4 | — | 0090-elements-2.js |
| resultText | 4273 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4284 | 40 | — | 0090-elements-2.js |
| supText | 4337 | 1 | — | 0090-elements-2.js |
| topApprox | 4339 | 13 | — | 0090-elements-2.js |
| answerWords | 4355 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4363 | 1 | — | 0090-elements-2.js |
| solved | 4364 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4367 | 1 | — | 0090-elements-2.js |
| resultLines | 4377 | 7 | — | 0090-elements-2.js |
| hasUnits | 4385 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4393 | 7 | — | 0090-elements-2.js |
| numberNodes | 4403 | 41 | — | 0090-elements-2.js |
| plainInto | 4445 | 14 | — | 0090-elements-2.js |
| groupText | 4465 | 14 | — | 0090-elements-2.js |
| mathWords | 4483 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4547 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4578 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4615 | 13 | — | 0090-elements-2.js |
| showResult | 4629 | 9 | — | 0090-elements-2.js |
| nearFit | 4638 | 12 | — | 0090-elements-2.js |
| showOnly | 4650 | 20 | — | 0090-elements-2.js |
| showReply | 4670 | 1 | — | 0090-elements-2.js |
| fitLines | 4673 | 37 | — | 0090-elements-2.js |
| isMathWord | 4713 | 1 | — | 0090-elements-2.js |
| mathResult | 4716 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4931 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4932 | 6 | — | 0090-elements-2.js |
| argName | 5018 | 8 | — | 0090-elements-2.js |
| argNames | 5026 | 1 | — | 0090-elements-2.js |
| kindText | 5027 | 7 | — | 0090-elements-2.js |
| lineMessage | 5037 | 1 | — | 0090-elements-2.js |
| localMessage | 5038 | 1 | — | 0090-elements-2.js |
| engineMessage | 5039 | 16 | — | 0090-elements-2.js |
| sayable | 5063 | 1 | — | 0090-elements-2.js |
| POLE | 5064 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5065 | 1 | — | 0090-elements-2.js |
| typedCall | 5067 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5071 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5082 | 1 | — | 0100-giac-1.js |
| casKind | 5086 | 4 | — | 0100-giac-1.js |
| lateReply | 5090 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5092 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5105 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5106 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5116 | 7 | — | 0100-giac-1.js |
| casHint | 5124 | 13 | — | 0100-giac-1.js |
| casLoad | 5140 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5144 | 9 | — | 0100-giac-1.js |
| casFailText | 5155 | 1 | — | 0100-giac-1.js |
| casPlain | 5162 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5163 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5168 | 6 | — | 0100-giac-1.js |
| casChecks | 5177 | 1 | — | 0100-giac-1.js |
| casSame | 5178 | 1 | — | 0100-giac-1.js |
| casClose | 5178 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5179 | 1 | — | 0100-giac-1.js |
| casCheck | 5179 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5186 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5216 | 21 | — | 0100-giac-1.js |
| casAngled | 5242 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5248 | 16 | — | 0100-giac-1.js |
| casSigned | 5267 | 9 | — | 0100-giac-1.js |
| casTry | 5277 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5425 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5448 | 65 | — | 0100-giac-1.js |
| whyNone | 5514 | 6 | — | 0100-giac-1.js |
| topArgs | 5521 | 10 | — | 0100-giac-1.js |
| orderNote | 5533 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5536 | 1 | — | 0100-giac-1.js |
| engineForm | 5537 | 1 | — | 0100-giac-1.js |
| exactAgain | 5548 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5559 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5597 | 15 | — | 0100-giac-1.js |
| quantityName | 5612 | 1 | — | 0100-giac-1.js |
| dimText | 5614 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5626 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5636 | 11 | — | 0100-giac-1.js |
| targetOf | 5648 | 19 | — | 0100-giac-1.js |
| dimSum | 5668 | 1 | — | 0100-giac-1.js |
| powersOf | 5669 | 1 | — | 0100-giac-1.js |
| sourceOf | 5671 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5690 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5691 | 1 | — | 0100-giac-1.js |
| otherKind | 5692 | 1 | — | 0100-giac-1.js |
| nearKind | 5695 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5753 | 25 | — | 0100-giac-1.js |
| showPreview | 5786 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5796 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5797 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5798 | 39 | — | 0100-giac-1.js |
| inchHint | 5840 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5854 | 1 | — | 0100-giac-1.js |
| symbolNote | 5857 | 21 | — | 0100-giac-1.js |
| inNote | 5879 | 4 | — | 0100-giac-1.js |
| inchNote | 5883 | 10 | — | 0100-giac-1.js |
| cutMessage | 5894 | 6 | — | 0100-giac-1.js |
| STARTING | 5901 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5916 | 1 | — | 0100-giac-1.js |
| fieldStep | 5917 | 1 | — | 0100-giac-1.js |
| later | 5918 | 1 | — | 0100-giac-1.js |
| waits | 5919 | 1 | — | 0100-giac-1.js |
| commit | 5940 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5959 | 5 | — | 0100-giac-1.js |
| unanswered | 5966 | 7 | — | 0100-giac-1.js |
| exactCame | 5976 | 3 | — | 0100-giac-1.js |
| commitWork | 5979 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6264 | 1 | — | 0100-giac-1.js |
| keptStale | 6265 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6269 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6273 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6284 | 11 | — | 0100-giac-1.js |
| keepLine | 6295 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6336 | 20 | — | 0100-giac-1.js |
| releaseKept | 6358 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6391 | 1 | — | 0100-giac-1.js |
| keptCut | 6398 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6449 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6474 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6507 | 16 | — | 0100-giac-1.js |
| definitionKept | 6525 | 23 | — | 0100-giac-1.js |
| definitionMade | 6548 | 11 | — | 0100-giac-1.js |
| setInput | 6559 | 13 | — | 0100-giac-1.js |
| hasAns | 6578 | 1 | — | 0110-giac-2.js |
| ansResolved | 6579 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6600 | 7 | — | 0110-giac-2.js |
| announce | 6632 | 7 | — | 0110-giac-2.js |
| formBoxes | 6665 | 1 | — | 0110-giac-2.js |
| cfRow | 6667 | 1 | — | 0110-giac-2.js |
| cfCol | 6668 | 1 | — | 0110-giac-2.js |
| cfOp | 6669 | 1 | — | 0110-giac-2.js |
| cfBig | 6670 | 1 | — | 0110-giac-2.js |
| cfT | 6671 | 1 | — | 0110-giac-2.js |
| cfLbl | 6672 | 1 | — | 0110-giac-2.js |
| textWidth | 6772 | 1 | — | 0110-giac-2.js |
| cfTeX | 6774 | 1 | — | 0110-giac-2.js |
| renderTeX | 6775 | 4 | — | 0110-giac-2.js |
| scanBox | 6783 | 11 | — | 0110-giac-2.js |
| boxText | 6795 | 5 | — | 0110-giac-2.js |
| asUnknown | 6803 | 5 | — | 0110-giac-2.js |
| formUnknown | 6811 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6813 | 9 | — | 0110-giac-2.js |
| formVar | 6823 | 5 | — | 0110-giac-2.js |
| formValue | 6828 | 10 | — | 0110-giac-2.js |
| eqNames | 6839 | 4 | — | 0110-giac-2.js |
| countEq | 6843 | 1 | — | 0110-giac-2.js |
| formProblems | 6845 | 36 | — | 0110-giac-2.js |
| formMissing | 6882 | 9 | — | 0110-giac-2.js |
| openForm | 6892 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7015 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7077 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7101 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7151 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7155 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7190 | 7 | — | 0110-giac-2.js |
| showCellPos | 7197 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7202 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7231 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7241 | 1 | — | 0110-giac-2.js |
| buildEquations | 7242 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7276 | 2 | — | 0110-giac-2.js |
| removeEquation | 7278 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7289 | 6 | — | 0110-giac-2.js |
| eqSide | 7296 | 5 | — | 0110-giac-2.js |
| solveExpr | 7301 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7315 | 4 | — | 0110-giac-2.js |
| closeForm | 7319 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7331 | 4 | — | 0110-giac-2.js |
| focusBox | 7338 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7347 | 11 | — | 0110-giac-2.js |
| formEnter | 7361 | 17 | — | 0110-giac-2.js |
| formChanged | 7378 | 68 | — | 0110-giac-2.js |
| revealResult | 7450 | 14 | — | 0110-giac-2.js |
| formInsert | 7465 | 16 | — | 0110-giac-2.js |
| formCalculate | 7481 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7514 | 8 | — | 0110-giac-2.js |
| formRestore | 7522 | 8 | — | 0110-giac-2.js |
| formRemember | 7531 | 19 | — | 0110-giac-2.js |
| keepDraft | 7553 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7558 | 5 | — | 0110-giac-2.js |
| formStep | 7564 | 14 | — | 0110-giac-2.js |
| formClear | 7578 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7589 | 23 | — | 0110-giac-2.js |
| matrixCells | 7613 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7623 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7636 | 8 | — | 0110-giac-2.js |
| tableIn | 7653 | 18 | — | 0110-giac-2.js |
| splitRow | 7671 | 1 | — | 0110-giac-2.js |
| pasteValue | 7687 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7695 | 10 | — | 0110-giac-2.js |
| pastedValues | 7706 | 7 | — | 0110-giac-2.js |
| pastedCells | 7714 | 8 | — | 0110-giac-2.js |
| pasteText | 7724 | 6 | — | 0110-giac-2.js |
| clipApi | 7733 | 1 | — | 0110-giac-2.js |
| clipShow | 7736 | 4 | — | 0110-giac-2.js |
| clipLook | 7740 | 8 | — | 0110-giac-2.js |
| clipPaste | 7748 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7761 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7830 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7839 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7868 | 27 | — | 0110-giac-2.js |
| parseBlock | 7896 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7910 | 21 | — | 0110-giac-2.js |
| formPaste | 7931 | 28 | — | 0110-giac-2.js |
| splitTop | 7961 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7972 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8015 | 9 | — | 0110-giac-2.js |
| hasX | 8030 | 1 | — | 0110-giac-2.js |
| r6 | 8031 | 1 | — | 0110-giac-2.js |
| eqVars | 8032 | 4 | — | 0110-giac-2.js |
| formGraphable | 8036 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8056 | 12 | — | 0110-giac-2.js |
| around | 8068 | 1 | — | 0110-giac-2.js |
| pairText | 8070 | 1 | — | 0110-giac-2.js |
| formGraph | 8071 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8155 | 11 | — | 0120-giac-3.js |
| plotSystem | 8167 | 15 | — | 0120-giac-3.js |
| matrixRows | 8193 | 15 | — | 0120-giac-3.js |
| graphRoute | 8208 | 39 | — | 0120-giac-3.js |
| graphOf | 8247 | 23 | — | 0120-giac-3.js |
| graphLabel | 8271 | 2 | — | 0120-giac-3.js |
| plottable | 8278 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8290 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8307 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8314 | 1 | — | 0120-giac-3.js |
| beforeClose | 8316 | 4 | — | 0120-giac-3.js |
| selectBox | 8322 | 17 | — | 0120-giac-3.js |
| firstPart | 8341 | 1 | — | 0120-giac-3.js |
| referenceParts | 8355 | 1 | — | 0120-giac-3.js |
| referenceText | 8356 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8357 | 1 | — | 0120-giac-3.js |
| lineRefs | 8359 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8360 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8387 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8409 | 1 | — | 0120-giac-3.js |
| asValue | 8412 | 1 | — | 0120-giac-3.js |
| refsPut | 8414 | 23 | — | 0120-giac-3.js |
| putAns | 8443 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8454 | 1 | — | 0120-giac-3.js |
| isOwnName | 8465 | 1 | — | 0120-giac-3.js |
| ansApart | 8466 | 1 | — | 0120-giac-3.js |
| ansFixed | 8467 | 12 | — | 0120-giac-3.js |
| ansNot | 8479 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8493 | 1 | — | 0120-giac-3.js |
| hasConstant | 8526 | 4 | — | 0120-giac-3.js |
| rowValue | 8531 | 9 | — | 0120-giac-3.js |
| wrapValue | 8545 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8548 | 7 | — | 0120-giac-3.js |
| roundHowText | 8556 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8562 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8568 | 1 | — | 0120-giac-3.js |
| sureZeros | 8573 | 6 | — | 0120-giac-3.js |
| endsOf | 8580 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8584 | 1 | — | 0120-giac-3.js |
| farFrom | 8586 | 8 | — | 0120-giac-3.js |
| halfUlp | 8595 | 1 | — | 0120-giac-3.js |
| keptValue | 8603 | 11 | — | 0120-giac-3.js |
| applyUnc | 8616 | 1 | — | 0120-giac-3.js |
| settlePM | 8621 | 1 | — | 0120-giac-3.js |
| settleUnc | 8626 | 24 | — | 0120-giac-3.js |
| pmRight | 8667 | 1 | — | 0120-giac-3.js |
| lossKind | 8668 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8683 | 1 | — | 0120-giac-3.js |
| lossFound | 8687 | 18 | — | 0120-giac-3.js |
| settleLoss | 8707 | 35 | — | 0120-giac-3.js |
| lossPreview | 8744 | 6 | — | 0120-giac-3.js |
| decParts | 8752 | 1 | — | 0120-giac-3.js |
| sigDigits | 8754 | 1 | — | 0120-giac-3.js |
| roundSig | 8756 | 1 | — | 0120-giac-3.js |
| decAgree | 8758 | 1 | — | 0120-giac-3.js |
| curPrecision | 8760 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8764 | 1 | — | 0120-giac-3.js |
| ansBack | 8780 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8797 | 1 | — | 0120-giac-3.js |
| bigGet | 8803 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8806 | 1 | — | 0120-giac-3.js |
| bigTried | 8807 | 1 | — | 0120-giac-3.js |
| hpGet | 8808 | 1 | — | 0120-giac-3.js |
| selUnc | 8812 | 5 | — | 0120-giac-3.js |
| lineUsable | 8818 | 1 | — | 0120-giac-3.js |
| refApprox | 8820 | 7 | — | 0120-giac-3.js |
| refineRefs | 8831 | 36 | — | 0120-giac-3.js |
| askExact | 8877 | 8 | — | 0120-giac-3.js |
| askValue | 8885 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8901 | 23 | — | 0120-giac-3.js |
| knowSure | 8926 | 26 | — | 0120-giac-3.js |
| sureRefs | 8953 | 6 | — | 0120-giac-3.js |
| lineAgain | 8964 | 1 | — | 0120-giac-3.js |
| ungrouped | 8965 | 1 | — | 0120-giac-3.js |
| bigExact | 8966 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9007 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9019 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9025 | 4 | — | 0120-giac-3.js |
| insertResult | 9030 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9068 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9077 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9079 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9085 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9086 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9094 | 1 | — | 0120-giac-3.js |
| renderHistory | 9102 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9141 | 6 | — | 0120-giac-3.js |
| drawOlder | 9147 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9164 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9168 | 12 | — | 0120-giac-3.js |
| seenExpr | 9181 | 1 | — | 0120-giac-3.js |
| historyItem | 9183 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9248 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9274 | 16 | — | 0120-giac-3.js |
| oneItems | 9297 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9298 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9299 | 11 | — | 0120-giac-3.js |
| oneLines | 9310 | 19 | — | 0120-giac-3.js |
| edgeFade | 9331 | 6 | — | 0120-giac-3.js |
| fadeSel | 9341 | 1 | — | 0120-giac-3.js |
| fadesIn | 9342 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9355 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9368 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9402 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9424 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9425 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9433 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9468 | 1 | — | 0120-giac-3.js |
| historyMenu | 9469 | 93 | — | 0120-giac-3.js |
| functionOfX | 9564 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9573 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9588 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9647 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9657 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9669 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9684 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9689 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9702 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9704 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9717 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9720 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9741 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9747 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9748 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9755 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9785 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9786 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9790 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9808 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9926 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9974 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10163 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10226 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10261 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10282 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11396 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11410 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11413 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11419 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11420 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11437 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11441 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11442 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11454 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11464 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11526 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11566 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11699 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11736 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11743 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11744 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11756 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11757 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11758 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11759 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11765 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11794 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11801 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11813 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11822 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11838 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11892 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11933 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11942 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11951 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11960 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11970 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11986 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11994 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12000 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12016 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12020 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12032 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12033 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12035 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12038 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12044 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12060 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12061 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12063 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12070 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12091 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12102 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12113 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12136 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12146 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12156 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12163 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12171 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12172 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12221 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12225 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12237 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12291 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12303 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12321 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12322 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12323 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12323 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12323 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12327 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12338 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12339 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12345 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12362 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12369 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12380 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12388 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12416 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12418 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12432 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12447 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12480 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12494 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12501 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12502 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12514 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12519 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12681 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12691 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12709 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12718 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12739 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12745 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12766 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12772 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12782 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12797 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12830 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12835 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12874 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12902 | 4 | — | 0150-a-line-of-the.js |
| layers | 12906 | 17 | — | 0150-a-line-of-the.js |
| panel | 12925 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12970 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13045 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13076 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13093 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13144 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13174 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13201 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13206 | 14 | — | 0160-examples.js |
| runStarter | 13220 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13230 | 1 | — | 0160-examples.js |
| useExample | 13372 | 4 | — | 0160-examples.js |
| openExamples | 13376 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13412 | 8 | — | 0170-catalogs.js |
| readCatalog | 13427 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13493 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13501 | 7 | — | 0170-catalogs.js |
| catName | 13549 | 1 | — | 0170-catalogs.js |
| openCatalog | 13719 | 67 | — | 0170-catalogs.js |
| localName | 13791 | 8 | — | 0170-catalogs.js |
| catalogRow | 13799 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13839 | 6 | — | 0170-catalogs.js |
| argSep | 13847 | 1 | — | 0170-catalogs.js |
| syntaxText | 13848 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13859 | 4 | — | 0170-catalogs.js |
| useItem | 13863 | 5 | — | 0170-catalogs.js |
| unitText | 13906 | 5 | — | 0170-catalogs.js |
| loadSugData | 13911 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13918 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13946 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13962 | 15 | — | 0170-catalogs.js |
| unitsIn | 13979 | 14 | — | 0170-catalogs.js |
| unitNote | 13993 | 1 | — | 0170-catalogs.js |
| conversionChips | 14033 | 13 | — | 0170-catalogs.js |
| nameChips | 14048 | 40 | — | 0170-catalogs.js |
| ownChips | 14089 | 7 | — | 0170-catalogs.js |
| unitCategory | 14097 | 4 | — | 0170-catalogs.js |
| showSuggest | 14101 | 11 | — | 0170-catalogs.js |
| applySuggest | 14113 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14139 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14181 | 62 | — | 0170-catalogs.js |
| argContext | 14249 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14267 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14304 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14338 | 1 | — | 0180-plot.js |
| topParts | 14340 | 12 | — | 0180-plot.js |
| topEquals | 14353 | 9 | — | 0180-plot.js |
| polarText | 14363 | 1 | — | 0180-plot.js |
| lineItems | 14365 | 28 | — | 0180-plot.js |
| equal2dKey | 14397 | 1 | — | 0180-plot.js |
| equal2dFor | 14398 | 9 | — | 0180-plot.js |
| plotItems | 14407 | 7 | — | 0180-plot.js |
| itemDefines | 14417 | 1 | — | 0180-plot.js |
| boxKind | 14432 | 1 | — | 0180-plot.js |
| tRange | 14434 | 1 | — | 0180-plot.js |
| sampleCurve | 14436 | 28 | — | 0180-plot.js |
| marchCells | 14466 | 48 | — | 0180-plot.js |
| gridAxis | 14514 | 1 | — | 0180-plot.js |
| computeImplicit | 14516 | 50 | — | 0180-plot.js |
| implicitWindow | 14567 | 8 | — | 0180-plot.js |
| shownExpr | 14578 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14590 | 1 | — | 0190-sliders.js |
| fkLetters | 14593 | 4 | — | 0190-sliders.js |
| sliderLetters | 14597 | 10 | — | 0190-sliders.js |
| withSliders | 14608 | 4 | — | 0190-sliders.js |
| sliderOf | 14615 | 9 | — | 0190-sliders.js |
| sliderSet | 14624 | 5 | — | 0190-sliders.js |
| sliderValues | 14629 | 5 | — | 0190-sliders.js |
| sliderShown | 14634 | 1 | — | 0190-sliders.js |
| sliderBox | 14637 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14765 | 22 | — | 0190-sliders.js |
| sliderGif | 14789 | 39 | — | 0190-sliders.js |
| frameWithBand | 14829 | 12 | — | 0190-sliders.js |
| closedCurve | 14843 | 6 | — | 0190-sliders.js |
| selfCrossings | 14855 | 35 | — | 0190-sliders.js |
| crossesItself | 14890 | 40 | — | 0190-sliders.js |
| polarCover | 14939 | 42 | — | 0190-sliders.js |
| overlapShare | 14981 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15021 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15052 | 1 | — | 0190-sliders.js |
| curveValue | 15053 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15074 | 23 | — | 0190-sliders.js |
| computeCurves | 15097 | 12 | — | 0190-sliders.js |
| curvesBox | 15110 | 8 | — | 0190-sliders.js |
| drawCurves | 15118 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15138 | 10 | — | 0190-sliders.js |
| openPlot | 15148 | 213 | — | 0190-sliders.js |
| openPlotWith | 15369 | 30 | — | 0190-sliders.js |
| askEngine | 15404 | 4 | — | 0190-sliders.js |
| askNumber | 15413 | 4 | — | 0190-sliders.js |
| askText | 15419 | 1 | — | 0190-sliders.js |
| withoutC | 15423 | 8 | — | 0190-sliders.js |
| applyPending | 15432 | 45 | — | 0190-sliders.js |
| compute | 15491 | 100 | — | 0190-sliders.js |
| autoView | 15591 | 50 | — | 0190-sliders.js |
| ctlRoom | 15642 | 4 | — | 0190-sliders.js |
| withoutRoom | 15647 | 5 | — | 0190-sliders.js |
| gifRoom | 15653 | 5 | — | 0190-sliders.js |
| niceStep | 15658 | 6 | — | 0190-sliders.js |
| fmt | 15665 | 7 | — | 0190-sliders.js |
| gridValues | 15674 | 8 | — | 0190-sliders.js |
| viewOk | 15683 | 4 | — | 0190-sliders.js |
| draw | 15687 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15798 | 27 | — | 0190-sliders.js |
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
| draw3d | 25124 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25911 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25924 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25945 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25976 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26196 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26197 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26199 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26208 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26209 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26213 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26221 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26222 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26228 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26239 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26240 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26253 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26286 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26300 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26320 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26343 | 22 | — | 0330-shapes-area-length-volume.js |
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
| geoProblem | 26519 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26532 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26559 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27103 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27109 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27113 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27114 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27115 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27121 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27140 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27198 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27202 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27208 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27216 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27229 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27434 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27491 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27494 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27497 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27498 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27499 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27525 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27532 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27544 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27553 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27573 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27596 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27602 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27606 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27625 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27663 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27707 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27741 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27743 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27744 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27750 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27752 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27764 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27777 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27789 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27800 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27819 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27832 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27854 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27861 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27873 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27878 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27923 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27951 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27966 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28014 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28262 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28287 | 14 | — | 0380-user-definitions.js |
| noteNames | 28302 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28321 | 8 | — | 0380-user-definitions.js |
| noArgument | 28330 | 1 | — | 0380-user-definitions.js |
| savedForm | 28332 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28337 | 30 | — | 0380-user-definitions.js |
| renameDef | 28371 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28382 | 5 | — | 0380-user-definitions.js |
| defsNow | 28432 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28438 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28454 | 1 | — | 0380-user-definitions.js |
| openDefs | 28455 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28610 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28618 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28637 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28672 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28683 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28684 | 5 | — | 0400-history-search-selection.js |
| againFor | 28692 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28699 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28706 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28716 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28720 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28768 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28780 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28801 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28813 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28826 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28839 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28840 | 32 | — | 0400-history-search-selection.js |
| selKey | 28877 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28878 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28902 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28927 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28935 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28964 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28971 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28985 | 15 | — | 0400-history-search-selection.js |
| putSum | 29001 | 35 | — | 0400-history-search-selection.js |
| selMore | 29036 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29074 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29079 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29091 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29092 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29108 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29117 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29155 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29169 | 7 | — | 0410-memory-keys.js |
| showMemory | 29176 | 12 | — | 0410-memory-keys.js |
| memOp | 29194 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29214 | 1 | — | 0410-memory-keys.js |
| memRecall | 29223 | 3 | — | 0410-memory-keys.js |
| memAdd | 29228 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29302 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29307 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29322 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29340 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29355 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29372 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29377 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29394 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29404 | 5 | — | 0420-what-is-new.js |
| CARDS | 29411 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29422 | 5 | — | 0420-what-is-new.js |
| closeNews | 29429 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29430 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29474 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29497 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29498 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29501 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29512 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29514 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29542 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29548 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29556 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29561 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29570 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29620 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29622 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29638 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29648 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29658 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29666 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29668 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29689 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29711 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29729 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29738 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29755 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29758 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29764 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29773 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29783 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29794 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29819 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29823 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29830 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29851 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29852 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29866 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29872 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29878 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29893 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29997 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30004 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30032 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30038 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30047 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30054 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30061 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30067 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30072 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30077 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30078 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30079 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30088 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30093 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30104 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30111 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30135 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30138 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30152 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30153 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30162 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30193 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30203 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30208 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30211 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30214 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30218 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30229 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30248 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30489 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30506 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30508 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30516 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30520 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30527 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30536 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30543 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30550 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30573 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30574 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30578 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30590 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30604 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30666 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30699 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30786 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30803 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30808 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30814 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30852 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30854 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30856 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30859 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30866 | 1 | — | 0440-everyday-calculations.js |
| grown | 30869 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30871 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30951 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30953 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30993 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31002 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31007 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31019 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31022 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31024 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31041 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31042 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31046 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31105 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31117 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31127 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31225 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31299 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31350 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31427 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31471 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31481 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31543 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31550 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31552 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31572 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31573 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31574 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31576 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31579 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31580 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31626 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31641 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31645 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31651 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31657 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31704 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31720 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31722 | 5 | — | 0460-statistics-1.js |
| statNum | 31728 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31743 | 5 | — | 0460-statistics-1.js |
| statVal | 31752 | 4 | — | 0460-statistics-1.js |
| statPlain | 31764 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31775 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31787 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31799 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31812 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31819 | 4 | — | 0460-statistics-1.js |
| statMedian | 31829 | 1 | — | 0460-statistics-1.js |
| statSum | 31833 | 5 | — | 0460-statistics-1.js |
| statDevs | 31840 | 4 | — | 0460-statistics-1.js |
| statOne | 31845 | 17 | — | 0460-statistics-1.js |
| allSame | 31865 | 1 | — | 0460-statistics-1.js |
| statLine | 31868 | 17 | — | 0460-statistics-1.js |
| statR2 | 31888 | 9 | — | 0460-statistics-1.js |
| statModels | 31898 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32023 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32037 | 1 | — | 0460-statistics-1.js |
| notePut | 32038 | 1 | — | 0460-statistics-1.js |
| noteSum | 32039 | 1 | — | 0460-statistics-1.js |
| cellPut | 32042 | 1 | — | 0460-statistics-1.js |
| cellSum | 32043 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32044 | 21 | — | 0460-statistics-1.js |
| slipKey | 32093 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32095 | 155 | — | 0460-statistics-1.js |
| importDecode | 32267 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32285 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32306 | 7 | — | 0460-statistics-1.js |
| importParse | 32314 | 33 | — | 0460-statistics-1.js |
| importFailText | 32347 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32361 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32376 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32452 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32476 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32482 | 2 | — | 0460-statistics-1.js |
| noteWord | 32486 | 1 | — | 0460-statistics-1.js |
| noteUses | 32488 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32502 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33215 | 9 | — | 0470-statistics-2.js |
| DISTS | 33225 | 7 | — | 0470-statistics-2.js |
| distCheck | 33234 | 7 | — | 0470-statistics-2.js |
| distPdf | 33242 | 14 | — | 0470-statistics-2.js |
| distMoments | 33277 | 7 | — | 0470-statistics-2.js |
| distRange | 33284 | 8 | — | 0470-statistics-2.js |
| distExpr | 33298 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33313 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33333 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33376 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33404 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33420 | 8 | — | 0470-statistics-2.js |
| tickNum | 33428 | 1 | — | 0470-statistics-2.js |
| binStep | 33432 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33443 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33445 | 1 | — | 0470-statistics-2.js |
| statsNow | 33451 | 1 | — | 0470-statistics-2.js |
| statsWith | 33458 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33470 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33493 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33507 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34263 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34269 | 5 | — | 0470-statistics-2.js |
| unitKind | 34287 | 1 | — | 0470-statistics-2.js |
| convUnits | 34290 | 1 | — | 0470-statistics-2.js |
| unitShort | 34292 | 1 | — | 0470-statistics-2.js |
| unitName | 34294 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34296 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34297 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34299 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34301 | 4 | — | 0470-statistics-2.js |
| plainText | 34311 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34313 | 6 | — | 0470-statistics-2.js |
| currencySign | 34320 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34327 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34333 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34335 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34338 | 1 | — | 0470-statistics-2.js |
| unitParts | 34340 | 13 | — | 0470-statistics-2.js |
| unitWords | 34354 | 1 | — | 0470-statistics-2.js |
| unitFind | 34356 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34378 | 33 | — | 0470-statistics-2.js |
| openConverter | 34413 | 5 | — | 0470-statistics-2.js |
| convertPane | 34425 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34432 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34896 | 7 | — | 0480-tools-1.js |
| toolTexts | 34908 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34921 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34930 | 4 | — | 0480-tools-1.js |
| toolMoment | 34939 | 1 | — | 0480-tools-1.js |
| toolCopy | 34940 | 1 | — | 0480-tools-1.js |
| toolKeep | 34941 | 1 | — | 0480-tools-1.js |
| toolMemo | 34943 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34944 | 1 | — | 0480-tools-1.js |
| itApi | 34945 | 8 | — | 0480-tools-1.js |
| loadCAD | 34954 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34960 | 4 | — | 0480-tools-1.js |
| cadApi | 34964 | 12 | — | 0480-tools-1.js |
| openCAD | 34976 | 4 | — | 0480-tools-1.js |
| pickCad | 34982 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35007 | 8 | — | 0480-tools-1.js |
| cadArrived | 35015 | 26 | — | 0480-tools-1.js |
| loadAR | 35042 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35045 | 4 | — | 0480-tools-1.js |
| arApi | 35051 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35058 | 3 | — | 0480-tools-1.js |
| loadTech | 35064 | 4 | — | 0480-tools-1.js |
| jsonOf | 35068 | 1 | — | 0480-tools-1.js |
| techApi | 35069 | 23 | — | 0480-tools-1.js |
| openTech | 35092 | 3 | — | 0480-tools-1.js |
| openToolLine | 35096 | 1 | — | 0480-tools-1.js |
| itKindOf | 35101 | 17 | — | 0480-tools-1.js |
| itWork | 35118 | 4 | — | 0480-tools-1.js |
| itPreview | 35123 | 8 | — | 0480-tools-1.js |
| itCommit | 35132 | 13 | — | 0480-tools-1.js |
| updateItBand | 35148 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35164 | 3 | — | 0480-tools-1.js |
| useTool | 35167 | 12 | — | 0480-tools-1.js |
| toolRow | 35179 | 5 | — | 0480-tools-1.js |
| openTools | 35185 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35255 | 2 | — | 0480-tools-1.js |
| PV | 35258 | 23 | — | 0480-tools-1.js |
| PHYS | 35283 | 146 | — | 0480-tools-1.js |
| typedSig | 35431 | 8 | — | 0480-tools-1.js |
| sigRound | 35443 | 17 | — | 0480-tools-1.js |
| unitShow | 35461 | 1 | — | 0480-tools-1.js |
| supNum | 35462 | 1 | — | 0480-tools-1.js |
| unitDim | 35465 | 8 | — | 0480-tools-1.js |
| closedExpr | 35476 | 1 | — | 0480-tools-1.js |
| physValue | 35477 | 16 | — | 0480-tools-1.js |
| physParse | 35494 | 6 | — | 0480-tools-1.js |
| physAsk | 35513 | 1 | — | 0480-tools-1.js |
| physGate | 35515 | 25 | — | 0480-tools-1.js |
| physSolve | 35540 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35592 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35789 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35790 | 1 | — | 0480-tools-1.js |
| prRng | 35793 | 5 | — | 0480-tools-1.js |
| prGcd | 35798 | 1 | — | 0480-tools-1.js |
| prQ | 35799 | 1 | — | 0480-tools-1.js |
| prQtext | 35800 | 1 | — | 0480-tools-1.js |
| prPoly | 35803 | 9 | — | 0480-tools-1.js |
| prMake | 35813 | 75 | — | 0480-tools-1.js |
| prSteps | 35889 | 1 | — | 0480-tools-1.js |
| prAsk | 35890 | 6 | — | 0480-tools-1.js |
| prAnswer | 35897 | 8 | — | 0480-tools-1.js |
| prParts | 35906 | 7 | — | 0480-tools-1.js |
| prJudge | 35914 | 23 | — | 0480-tools-1.js |
| prHint | 35938 | 11 | — | 0480-tools-1.js |
| prRedo | 35949 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35950 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35951 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35955 | 2 | — | 0480-tools-1.js |
| prIsIT | 35957 | 1 | — | 0480-tools-1.js |
| prSub | 35958 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35959 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35960 | 76 | — | 0480-tools-1.js |
| prAskIT | 36036 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36062 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36074 | 18 | — | 0480-tools-1.js |
| prHintIT | 36093 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36121 | 32 | — | 0480-tools-1.js |
| itGoName | 36269 | 6 | — | 0490-tools-2.js |
| itGo | 36275 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36280 | 23 | — | 0490-tools-2.js |
| openITIndex | 36303 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36317 | 13 | — | 0490-tools-2.js |
| prPrint | 36330 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36340 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36450 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36534 | 1 | — | 0490-tools-2.js |
| cardOf | 36543 | 1 | — | 0490-tools-2.js |
| levelName | 36544 | 1 | — | 0490-tools-2.js |
| openLearn | 36545 | 31 | — | 0490-tools-2.js |
| cardGraph | 36577 | 37 | — | 0490-tools-2.js |
| cardExample | 36618 | 18 | — | 0490-tools-2.js |
| cardSection | 36636 | 1 | — | 0490-tools-2.js |
| symLearned | 36653 | 1 | — | 0490-tools-2.js |
| symDictInto | 36654 | 25 | — | 0490-tools-2.js |
| symExample | 36683 | 7 | — | 0490-tools-2.js |
| symSlider | 36691 | 28 | — | 0490-tools-2.js |
| openSymCard | 36720 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36747 | 33 | — | 0490-tools-2.js |
| openCard | 36781 | 35 | — | 0490-tools-2.js |
| autoArgs | 36817 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36818 | 27 | — | 0490-tools-2.js |
| keyWhere | 36849 | 8 | — | 0490-tools-2.js |
| howShown | 36857 | 1 | — | 0490-tools-2.js |
| howGo | 36858 | 1 | — | 0490-tools-2.js |
| howRow | 36859 | 9 | — | 0490-tools-2.js |
| cardForLine | 36869 | 24 | — | 0490-tools-2.js |
| cardKeys | 36894 | 1 | — | 0490-tools-2.js |
| cardHow | 36899 | 7 | — | 0490-tools-2.js |
| lsE | 36907 | 1 | — | 0490-tools-2.js |
| lsS | 36908 | 1 | — | 0490-tools-2.js |
| ownText | 36910 | 1 | — | 0490-tools-2.js |
| lessonFill | 36921 | 10 | — | 0490-tools-2.js |
| prHow | 36933 | 1 | — | 0490-tools-2.js |
| unitSheet | 36936 | 10 | — | 0490-tools-2.js |
| newestLine | 36949 | 1 | — | 0490-tools-2.js |
| openToolId | 36950 | 1 | — | 0490-tools-2.js |
| open3dTry | 36952 | 7 | — | 0490-tools-2.js |
| needLine | 36959 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36960 | 36 | — | 0490-tools-2.js |
| openAppCard | 36996 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37015 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37020 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37028 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37038 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37072 | 8 | — | 0500-lists.js |
| openLists | 37080 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37104 | 2 | — | 0510-result-actions.js |
| copyActs | 37106 | 1 | — | 0510-result-actions.js |
| valueSheet | 37107 | 6 | — | 0510-result-actions.js |
| resultSheet | 37121 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37134 | 7 | — | 0510-result-actions.js |
| keepResult | 37149 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37159 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37340 | 24 | — | 0520-settings.js |
| openSettings | 37364 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37573 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37615 | 1 | — | 0520-settings.js |
| updateChips | 37616 | 12 | — | 0520-settings.js |
| fitBar | 37636 | 6 | — | 0520-settings.js |
| fitEntry | 37661 | 33 | — | 0520-settings.js |
| fieldInSight | 37696 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37706 | 10 | — | 0520-settings.js |
| precisionOther | 37717 | 6 | — | 0520-settings.js |
| cycle | 37723 | 7 | — | 0520-settings.js |
| quickNow | 37734 | 1 | — | 0520-settings.js |
| quickSheet | 37735 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37757 | 6 | — | 0520-settings.js |
| saveSettings | 37768 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37786 | 5 | — | 0530-about.js |
| shareApp | 37792 | 6 | — | 0530-about.js |
| sendFeedback | 37800 | 9 | — | 0530-about.js |
| openAbout | 37809 | 53 | — | 0530-about.js |
| loadLicenses | 37863 | 10 | — | 0530-about.js |
| openLicenses | 37873 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37902 | 1 | — | 0540-pro.js |
| proPrompt | 37908 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37945 | 5 | — | 0540-pro.js |
| openTerms | 37953 | 1 | — | 0540-pro.js |
| cautionLine | 37959 | 4 | — | 0540-pro.js |
| joinSentences | 37964 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37969 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37981 | 1 | — | 0540-pro.js |
| PRO_LINE | 37983 | 24 | — | 0540-pro.js |
| PRO_INFO | 38008 | 32 | — | 0540-pro.js |
| proFeatures | 38044 | 7 | — | 0540-pro.js |
| proIco | 38074 | 6 | — | 0540-pro.js |
| freeFeatures | 38081 | 6 | — | 0540-pro.js |
| openPro | 38087 | 7 | — | 0540-pro.js |
| proStrip | 38098 | 18 | — | 0540-pro.js |
| fillPro | 38116 | 78 | — | 0540-pro.js |
| buyPro | 38194 | 4 | — | 0540-pro.js |
| restorePro | 38198 | 5 | — | 0540-pro.js |
| proChanged | 38204 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38220 | 30 | — | 0550-export.js |
| plainNumber | 38255 | 4 | — | 0550-export.js |
| clearHistImport | 38267 | 4 | histImport | 0550-export.js |
| importHistory | 38271 | 6 | histImport | 0550-export.js |
| csvContext | 38292 | 6 | — | 0550-export.js |
| readContext | 38298 | 13 | — | 0550-export.js |
| mapSnapshot | 38311 | 1 | — | 0550-export.js |
| fitFormOk | 38316 | 1 | — | 0550-export.js |
| histArith | 38317 | 1 | — | 0550-export.js |
| histValueOk | 38318 | 1 | — | 0550-export.js |
| saysExact | 38321 | 1 | — | 0550-export.js |
| keptValueOk | 38322 | 1 | — | 0550-export.js |
| histDec | 38330 | 1 | — | 0550-export.js |
| histValueCell | 38349 | 1 | — | 0550-export.js |
| histSolFits | 38352 | 9 | — | 0550-export.js |
| histValueFits | 38364 | 21 | — | 0550-export.js |
| histToolFromFile | 38389 | 15 | — | 0550-export.js |
| exprForm | 38408 | 1 | — | 0550-export.js |
| histKeyExpr | 38409 | 1 | — | 0550-export.js |
| histFromComma | 38411 | 7 | — | 0550-export.js |
| histFromFile | 38422 | 6 | — | 0550-export.js |
| histExprFromFile | 38431 | 4 | — | 0550-export.js |
| histMinute | 38437 | 1 | — | 0550-export.js |
| histFileSame | 38450 | 23 | — | 0550-export.js |
| histAnswerKey | 38476 | 6 | — | 0550-export.js |
| histSameLine | 38485 | 2 | — | 0550-export.js |
| renumberRead | 38491 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38506 | 6 | — | 0550-export.js |
| parseHistoryFile | 38513 | 102 | — | 0550-export.js |
| histCsvKey | 38641 | 1 | — | 0550-export.js |
| readHistoryFile | 38650 | 85 | histPinned | 0550-export.js |
| historyFileText | 38739 | 1 | — | 0550-export.js |
| exportHistory | 38742 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38766 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38771 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38779 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38789 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38795 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38804 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38822 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38852 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38875 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38887 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38898 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38939 | 7 | — | 0570-back-pause.js |
| resetKeys | 38950 | 5 | — | 0570-back-pause.js |
| resetSheet | 38955 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38980 | 12 | — | 0570-back-pause.js |
| undoReady | 38994 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38998 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39000 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39003 | 7 | — | 0570-back-pause.js |
| resetAll | 39010 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39040 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39049 | 23 | — | 0570-back-pause.js |
| defsOf | 39072 | 1 | — | 0570-back-pause.js |
| namesGone | 39074 | 10 | — | 0570-back-pause.js |
| putBackLater | 39087 | 7 | — | 0570-back-pause.js |
| lostSheet | 39096 | 10 | — | 0570-back-pause.js |
| resetUndo | 39106 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39167 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39176 | 4 | — | 0570-back-pause.js |
| plainObj | 39180 | 1 | — | 0570-back-pause.js |
| keptInner | 39182 | 1 | — | 0570-back-pause.js |
| nameOk | 39184 | 1 | — | 0570-back-pause.js |
| textOk | 39185 | 1 | — | 0570-back-pause.js |
| defVarOk | 39186 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39187 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39190 | 2 | — | 0570-back-pause.js |
| backupValue | 39193 | 57 | — | 0570-back-pause.js |
| backupCheck | 39253 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39302 | 4 | — | 0570-back-pause.js |
| utf8Size | 39327 | 10 | — | 0570-back-pause.js |
| megabytes | 39337 | 1 | — | 0570-back-pause.js |
| groupedInt | 39338 | 1 | — | 0570-back-pause.js |
| backupOver | 39340 | 35 | — | 0570-back-pause.js |
| backupData | 39376 | 24 | — | 0570-back-pause.js |
| backupExport | 39400 | 31 | — | 0570-back-pause.js |
| backupSaved | 39432 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39446 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39464 | 13 | — | 0570-back-pause.js |
| backupArrived | 39478 | 7 | — | 0570-back-pause.js |
| backupSheet | 39486 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39516 | 1 | — | 0570-back-pause.js |
| defineEach | 39518 | 13 | — | 0570-back-pause.js |
| backupApply | 39531 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39582 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39583 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39616 | 3 | — | 0580-boot.js |
| activeSkin | 39619 | 1 | — | 0580-boot.js |
| skinFace | 39621 | 6 | — | 0580-boot.js |
| openSettingAt | 39628 | 8 | — | 0580-boot.js |
| openThemes | 39637 | 5 | — | 0580-boot.js |
| closeSkinTip | 39647 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39648 | 21 | skinTip | 0580-boot.js |
| tellBars | 39672 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39682 | 7 | — | 0580-boot.js |
| addKeyHint | 39690 | 4 | — | 0580-boot.js |
| syncKeyHints | 39694 | 6 | — | 0580-boot.js |
| fitKeyHints | 39702 | 13 | — | 0580-boot.js |
| applyTheme | 39716 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39747 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39772 | 18 | — | 0580-boot.js |
| chooseLanguage | 39793 | 5 | — | 0580-boot.js |
| langAutoLabel | 39799 | 5 | — | 0580-boot.js |
| langAutoNote | 39804 | 1 | — | 0580-boot.js |
| setLanguage | 39805 | 27 | — | 0580-boot.js |
| laterScript | 39861 | 23 | — | 0580-boot.js |
| holdTaps | 39886 | 18 | — | 0580-boot.js |
| readKatex | 39905 | 19 | — | 0580-boot.js |
| wordsMoved | 39928 | 7 | — | 0580-boot.js |
| afterStart | 39935 | 1 | — | 0580-boot.js |
| boot | 39936 | 38 | — | 0580-boot.js |
| startEngine | 39976 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39978 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40025 | 7 | — | 0580-boot.js |
