# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,171、ページの関数の一番上の関数 1,844、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25118 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33618 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32613 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26553 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5979 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34543 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30236 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24862 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28008 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15142 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37475 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18568 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27223 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23947 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9974 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21251 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35703 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22940 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22023 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18791 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12513 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23739 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32206 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28449 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19355 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35394 | 146 | tools | 0480-tools-1.js |
| revShells | 18047 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18311 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5277 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15862 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12683 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2911 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11715 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2472 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28630 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9101 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28769 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32485 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 63 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13873 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39694 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5901 | 4 | 2 | commit, commitWork |
| stopping | 5901 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39759 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3721 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5901 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13194 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13873 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38375 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38999 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3721 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2472 | 6 | 1 | applyDualKeys |
| rpnKeys | 2427 | 5 | 1 | buildKeypad |
| digitsSeen | 29645 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37887 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2586 | 2 | 1 | progBand |
| rpnEl | 2786 | 2 | 1 | rpnPaint |
| previewTimer | 3721 | 2 | 1 | exprChanged |
| busyTimer | 5901 | 2 | 1 | commitWork |
| flashTimer | 6272 | 2 | 1 | flashRecorded |
| iRad | 16277 | 2 | 1 | computeCurveSolid |
| engineError | 37887 | 2 | 1 | tryEngine |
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
| markEditing | 11794 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11806 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11816 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11832 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11886 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11927 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11936 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11945 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11954 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11964 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11980 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11988 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11994 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12010 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12014 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12026 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12027 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12029 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12032 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12038 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12054 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12055 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12057 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12064 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12085 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12096 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12107 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12130 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12140 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12150 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12157 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12165 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12166 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12215 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12219 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12231 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12285 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12297 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12315 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12316 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12317 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12317 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12317 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12321 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12332 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12333 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12339 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12356 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12363 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12374 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12382 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12410 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12412 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12426 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12441 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12474 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12488 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12495 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12496 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12508 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12513 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12675 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12685 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12703 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12712 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12733 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12739 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12760 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12766 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12776 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12791 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12824 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12829 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12868 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12896 | 4 | — | 0150-a-line-of-the.js |
| layers | 12900 | 17 | — | 0150-a-line-of-the.js |
| panel | 12919 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12964 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13039 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13070 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13087 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13138 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13168 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13195 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13200 | 14 | — | 0160-examples.js |
| runStarter | 13214 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13224 | 1 | — | 0160-examples.js |
| useExample | 13366 | 4 | — | 0160-examples.js |
| openExamples | 13370 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13406 | 8 | — | 0170-catalogs.js |
| readCatalog | 13421 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13487 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13495 | 7 | — | 0170-catalogs.js |
| catName | 13543 | 1 | — | 0170-catalogs.js |
| openCatalog | 13713 | 67 | — | 0170-catalogs.js |
| localName | 13785 | 8 | — | 0170-catalogs.js |
| catalogRow | 13793 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13833 | 6 | — | 0170-catalogs.js |
| argSep | 13841 | 1 | — | 0170-catalogs.js |
| syntaxText | 13842 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13853 | 4 | — | 0170-catalogs.js |
| useItem | 13857 | 5 | — | 0170-catalogs.js |
| unitText | 13900 | 5 | — | 0170-catalogs.js |
| loadSugData | 13905 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13912 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13940 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13956 | 15 | — | 0170-catalogs.js |
| unitsIn | 13973 | 14 | — | 0170-catalogs.js |
| unitNote | 13987 | 1 | — | 0170-catalogs.js |
| conversionChips | 14027 | 13 | — | 0170-catalogs.js |
| nameChips | 14042 | 40 | — | 0170-catalogs.js |
| ownChips | 14083 | 7 | — | 0170-catalogs.js |
| unitCategory | 14091 | 4 | — | 0170-catalogs.js |
| showSuggest | 14095 | 11 | — | 0170-catalogs.js |
| applySuggest | 14107 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14133 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14175 | 62 | — | 0170-catalogs.js |
| argContext | 14243 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14261 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14298 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14332 | 1 | — | 0180-plot.js |
| topParts | 14334 | 12 | — | 0180-plot.js |
| topEquals | 14347 | 9 | — | 0180-plot.js |
| polarText | 14357 | 1 | — | 0180-plot.js |
| lineItems | 14359 | 28 | — | 0180-plot.js |
| equal2dKey | 14391 | 1 | — | 0180-plot.js |
| equal2dFor | 14392 | 9 | — | 0180-plot.js |
| plotItems | 14401 | 7 | — | 0180-plot.js |
| itemDefines | 14411 | 1 | — | 0180-plot.js |
| boxKind | 14426 | 1 | — | 0180-plot.js |
| tRange | 14428 | 1 | — | 0180-plot.js |
| sampleCurve | 14430 | 28 | — | 0180-plot.js |
| marchCells | 14460 | 48 | — | 0180-plot.js |
| gridAxis | 14508 | 1 | — | 0180-plot.js |
| computeImplicit | 14510 | 50 | — | 0180-plot.js |
| implicitWindow | 14561 | 8 | — | 0180-plot.js |
| shownExpr | 14572 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14584 | 1 | — | 0190-sliders.js |
| fkLetters | 14587 | 4 | — | 0190-sliders.js |
| sliderLetters | 14591 | 10 | — | 0190-sliders.js |
| withSliders | 14602 | 4 | — | 0190-sliders.js |
| sliderOf | 14609 | 9 | — | 0190-sliders.js |
| sliderSet | 14618 | 5 | — | 0190-sliders.js |
| sliderValues | 14623 | 5 | — | 0190-sliders.js |
| sliderShown | 14628 | 1 | — | 0190-sliders.js |
| sliderBox | 14631 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14759 | 22 | — | 0190-sliders.js |
| sliderGif | 14783 | 39 | — | 0190-sliders.js |
| frameWithBand | 14823 | 12 | — | 0190-sliders.js |
| closedCurve | 14837 | 6 | — | 0190-sliders.js |
| selfCrossings | 14849 | 35 | — | 0190-sliders.js |
| crossesItself | 14884 | 40 | — | 0190-sliders.js |
| polarCover | 14933 | 42 | — | 0190-sliders.js |
| overlapShare | 14975 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15015 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15046 | 1 | — | 0190-sliders.js |
| curveValue | 15047 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15068 | 23 | — | 0190-sliders.js |
| computeCurves | 15091 | 12 | — | 0190-sliders.js |
| curvesBox | 15104 | 8 | — | 0190-sliders.js |
| drawCurves | 15112 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15132 | 10 | — | 0190-sliders.js |
| openPlot | 15142 | 213 | — | 0190-sliders.js |
| openPlotWith | 15363 | 30 | — | 0190-sliders.js |
| askEngine | 15398 | 4 | — | 0190-sliders.js |
| askNumber | 15407 | 4 | — | 0190-sliders.js |
| askText | 15413 | 1 | — | 0190-sliders.js |
| withoutC | 15417 | 8 | — | 0190-sliders.js |
| applyPending | 15426 | 45 | — | 0190-sliders.js |
| compute | 15485 | 100 | — | 0190-sliders.js |
| autoView | 15585 | 50 | — | 0190-sliders.js |
| ctlRoom | 15636 | 4 | — | 0190-sliders.js |
| withoutRoom | 15641 | 5 | — | 0190-sliders.js |
| gifRoom | 15647 | 5 | — | 0190-sliders.js |
| niceStep | 15652 | 6 | — | 0190-sliders.js |
| fmt | 15659 | 7 | — | 0190-sliders.js |
| gridValues | 15668 | 8 | — | 0190-sliders.js |
| viewOk | 15677 | 4 | — | 0190-sliders.js |
| draw | 15681 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15792 | 27 | — | 0190-sliders.js |
| shortValue | 15821 | 10 | — | 0190-sliders.js |
| zoom | 15831 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15862 | 134 | — | 0190-sliders.js |
| showPoint | 15996 | 22 | — | 0190-sliders.js |
| setItems | 16019 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16051 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16099 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16100 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16105 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16124 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16128 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16129 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16144 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16173 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16187 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16212 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16275 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16280 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16281 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16287 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16299 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16313 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16319 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16328 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16354 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16372 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16396 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16408 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16417 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16430 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16450 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16473 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16481 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16483 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16497 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16523 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16525 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16531 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16555 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16575 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16598 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16604 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16612 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16634 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16665 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16671 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16681 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16713 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16733 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16735 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16745 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16763 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16771 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16780 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16810 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16822 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16835 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16837 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16842 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16848 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16849 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16851 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16852 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16859 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16869 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16877 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16929 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16950 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16955 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16963 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16978 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17010 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17079 | 65 | — | 0230-area.js |
| syncAreaBox | 17145 | 8 | — | 0230-area.js |
| setAreaOpen | 17155 | 11 | — | 0230-area.js |
| revToggled | 17168 | 11 | — | 0230-area.js |
| revFailed | 17187 | 6 | — | 0230-area.js |
| revLit | 17193 | 1 | — | 0230-area.js |
| revTo3d | 17194 | 25 | — | 0230-area.js |
| revHint | 17221 | 13 | — | 0230-area.js |
| revReady | 17236 | 7 | — | 0230-area.js |
| buildShapes | 17247 | 27 | — | 0230-area.js |
| buildShapes2d | 17274 | 1 | — | 0230-area.js |
| drawShape2d | 17277 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17289 | 23 | — | 0230-area.js |
| areaG | 17312 | 1 | — | 0230-area.js |
| areaTyped | 17316 | 1 | — | 0230-area.js |
| areaPairChanged | 17317 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17389 | 16 | — | 0230-area.js |
| findCrossings | 17409 | 52 | — | 0230-area.js |
| crossingsOver | 17464 | 12 | — | 0230-area.js |
| short | 17477 | 1 | — | 0230-area.js |
| splitRoots | 17479 | 8 | — | 0230-area.js |
| computeArea | 17490 | 12 | — | 0230-area.js |
| areaNotDrawn | 17503 | 10 | — | 0230-area.js |
| areaKey | 17514 | 4 | — | 0230-area.js |
| showAreaMode | 17518 | 7 | — | 0230-area.js |
| setAreaMode | 17525 | 11 | — | 0230-area.js |
| revealArea | 17537 | 9 | — | 0230-area.js |
| computeAreaOnly | 17547 | 95 | — | 0230-area.js |
| seriesY | 17644 | 11 | — | 0230-area.js |
| drawArea | 17655 | 88 | — | 0230-area.js |
| fmtK | 17744 | 5 | — | 0230-area.js |
| revState | 17750 | 4 | — | 0230-area.js |
| revUndoable | 17754 | 12 | — | 0230-area.js |
| revRestore | 17766 | 7 | — | 0230-area.js |
| revOpen | 17774 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17793 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17794 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17796 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17801 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17813 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17816 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17829 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17844 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17893 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17900 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17907 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17918 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17941 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17962 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17976 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17986 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17990 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18045 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18047 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18193 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18220 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18311 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18457 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18489 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18502 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18518 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18519 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18521 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18533 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18546 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18553 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18557 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18568 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18774 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18791 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18957 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18975 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18978 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19002 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19022 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19029 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19054 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19067 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19133 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19246 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19281 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19294 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19324 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19346 | 1 | — | 0260-volume.js |
| shapeTo3d | 19348 | 7 | — | 0260-volume.js |
| buildVolume3d | 19355 | 146 | — | 0260-volume.js |
| volumeAuto | 19503 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19515 | 7 | — | 0260-volume.js |
| drawSphere | 19524 | 26 | — | 0260-volume.js |
| clearVolume | 19551 | 8 | — | 0260-volume.js |
| setVolumeShade | 19561 | 15 | — | 0260-volume.js |
| solidNow | 19584 | 7 | — | 0260-volume.js |
| showSolidValues | 19591 | 17 | — | 0260-volume.js |
| solidRefresh | 19609 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19614 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19621 | 30 | — | 0260-volume.js |
| volumeSetup | 19652 | 10 | — | 0260-volume.js |
| realRegion | 19672 | 10 | — | 0260-volume.js |
| findRealRegion | 19682 | 58 | — | 0260-volume.js |
| signChanges | 19741 | 9 | — | 0260-volume.js |
| polar | 19750 | 1 | — | 0260-volume.js |
| regionExpr | 19753 | 6 | — | 0260-volume.js |
| regionNumeric | 19761 | 10 | — | 0260-volume.js |
| regionDigits | 19772 | 1 | — | 0260-volume.js |
| regionExact | 19778 | 1 | — | 0260-volume.js |
| regionIntegral | 19781 | 8 | — | 0260-volume.js |
| aboutValue | 19790 | 1 | — | 0260-volume.js |
| computeVolume | 19793 | 32 | — | 0260-volume.js |
| encOffer | 19828 | 9 | — | 0260-volume.js |
| computeSurface | 19839 | 71 | — | 0260-volume.js |
| encD | 19933 | 1 | — | 0260-volume.js |
| encGrid | 19935 | 5 | — | 0260-volume.js |
| encParts | 19941 | 22 | — | 0260-volume.js |
| encEdge | 19965 | 14 | — | 0260-volume.js |
| nearSimples | 19980 | 12 | — | 0260-volume.js |
| nearSimple | 19992 | 1 | — | 0260-volume.js |
| shiftSq | 19994 | 1 | — | 0260-volume.js |
| encValues | 19996 | 1 | — | 0260-volume.js |
| encRound | 19998 | 39 | — | 0260-volume.js |
| encRect | 20039 | 33 | — | 0260-volume.js |
| encSum | 20074 | 28 | — | 0260-volume.js |
| encNumeric | 20104 | 6 | — | 0260-volume.js |
| encText | 20111 | 12 | — | 0260-volume.js |
| encExpr | 20125 | 13 | — | 0260-volume.js |
| encIntegral | 20140 | 20 | — | 0260-volume.js |
| encRegion | 20163 | 34 | — | 0260-volume.js |
| computeEnclosed | 20198 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20288 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20289 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20302 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20314 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20335 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20337 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20437 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20510 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20527 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20527 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20529 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20537 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20552 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20560 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20566 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20601 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20611 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20623 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20707 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20713 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20722 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20801 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20803 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20812 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20837 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20868 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20934 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20954 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20967 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20978 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20979 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20985 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21044 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21044 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21045 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21046 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21047 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21048 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21085 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21099 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21100 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21106 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21130 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21139 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21174 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21181 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21184 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21191 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21209 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21216 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21244 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21250 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21251 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21441 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21454 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21504 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21512 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21528 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21562 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21580 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21581 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21588 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21594 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21606 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21611 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21626 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21645 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21666 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21716 | 10 | — | 0290-3d-plot-1.js |
| labText | 21727 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21730 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21731 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21742 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21757 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21762 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21781 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21796 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21825 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21827 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21829 | 1 | — | 0290-3d-plot-1.js |
| digits | 21831 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21841 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21845 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21852 | 29 | — | 0290-3d-plot-1.js |
| digText | 21882 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21891 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21893 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21895 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21899 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21911 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21991 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22000 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22016 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22023 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22198 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22225 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22254 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22275 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22287 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22300 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22313 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22371 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22374 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22403 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22481 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22512 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22553 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22598 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22605 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22611 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22620 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22625 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22631 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22632 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22633 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22637 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22638 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22639 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22647 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22699 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22723 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22780 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22810 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22843 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22867 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22874 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22933 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22940 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23151 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23170 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23213 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23216 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23217 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23219 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23223 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23229 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23344 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23393 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23413 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23548 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23561 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23618 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23739 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23904 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23947 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24148 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24169 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24171 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24182 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24201 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24232 | 1 | — | 0310-3d-plot-3.js |
| pp | 24234 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24237 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24244 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24254 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24261 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24299 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24339 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24347 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24354 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24384 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24386 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24393 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24410 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24424 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24499 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24614 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24684 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24713 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24766 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24791 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24850 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24862 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25114 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25118 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25905 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25918 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25939 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25970 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26190 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26191 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26193 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26202 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26203 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26207 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26215 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26216 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26222 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26233 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26234 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26247 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26280 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26294 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26314 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26337 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26361 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26381 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26398 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26403 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26409 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26423 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26424 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26449 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26475 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26489 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26513 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26526 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26553 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27097 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27103 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27107 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27108 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27109 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27115 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27134 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27192 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27196 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27202 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27210 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27223 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27428 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27485 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27488 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27491 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27492 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27493 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27519 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27526 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27538 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27547 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27567 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27590 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27596 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27600 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27619 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27657 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27701 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27735 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27737 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27738 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27744 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27746 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27758 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27771 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27783 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27794 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27813 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27826 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27848 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27855 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27867 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27872 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27917 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27945 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27960 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28008 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28256 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28281 | 14 | — | 0380-user-definitions.js |
| noteNames | 28296 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28315 | 8 | — | 0380-user-definitions.js |
| noArgument | 28324 | 1 | — | 0380-user-definitions.js |
| savedForm | 28326 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28331 | 30 | — | 0380-user-definitions.js |
| renameDef | 28365 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28376 | 5 | — | 0380-user-definitions.js |
| defsNow | 28426 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28432 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28448 | 1 | — | 0380-user-definitions.js |
| openDefs | 28449 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28604 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28612 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28631 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28666 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28677 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28678 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28690 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28697 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28706 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28710 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28758 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28770 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28791 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28803 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28816 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28829 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28830 | 31 | — | 0400-history-search-selection.js |
| selKey | 28866 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28867 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28891 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28916 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28924 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28953 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28960 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28974 | 15 | — | 0400-history-search-selection.js |
| putSum | 28990 | 35 | — | 0400-history-search-selection.js |
| selMore | 29025 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29063 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29068 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29080 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29081 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29097 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29106 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29143 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29157 | 7 | — | 0410-memory-keys.js |
| showMemory | 29164 | 12 | — | 0410-memory-keys.js |
| memOp | 29182 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29202 | 1 | — | 0410-memory-keys.js |
| memRecall | 29211 | 3 | — | 0410-memory-keys.js |
| memAdd | 29216 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29290 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29295 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29310 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29328 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29343 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29360 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29365 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29382 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29392 | 5 | — | 0420-what-is-new.js |
| CARDS | 29399 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29410 | 5 | — | 0420-what-is-new.js |
| closeNews | 29417 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29418 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29462 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29485 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29486 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29489 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29500 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29502 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29530 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29536 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29544 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29549 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29558 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29608 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29610 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29626 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29636 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29646 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29654 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29656 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29677 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29699 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29717 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29726 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29743 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29746 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29752 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29761 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29771 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29782 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29807 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29811 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29818 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29839 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29840 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29854 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29860 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29866 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29881 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29985 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29992 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30020 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30026 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30035 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30042 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30049 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30055 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30060 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30065 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30066 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30067 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30076 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30081 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30092 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30099 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30123 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30126 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30140 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30141 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30150 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30181 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30191 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30196 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30199 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30202 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30206 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30217 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30236 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30490 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30507 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30509 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30517 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30521 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30528 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30537 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30544 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30551 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30574 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30575 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30579 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30591 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30605 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30667 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30700 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30787 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30804 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30809 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30815 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30853 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30855 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30857 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30860 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30867 | 1 | — | 0440-everyday-calculations.js |
| grown | 30870 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30875 | 110 | — | 0440-everyday-calculations.js |
| yearLabel | 30988 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30990 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31030 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31039 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31040 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31042 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31042 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31044 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31046 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31049 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31053 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31053 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31055 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31056 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31057 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31059 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31061 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31079 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31083 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31143 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31151 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31158 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31173 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31237 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31336 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31410 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31461 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31538 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31582 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31592 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31654 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31661 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31663 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31683 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31684 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31685 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31687 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31690 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31691 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31737 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31752 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31756 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31762 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31768 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31815 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31831 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31833 | 5 | — | 0460-statistics-1.js |
| statNum | 31839 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31854 | 5 | — | 0460-statistics-1.js |
| statVal | 31863 | 4 | — | 0460-statistics-1.js |
| statPlain | 31875 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31886 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31898 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31910 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31923 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31930 | 4 | — | 0460-statistics-1.js |
| statMedian | 31940 | 1 | — | 0460-statistics-1.js |
| statSum | 31944 | 5 | — | 0460-statistics-1.js |
| statDevs | 31951 | 4 | — | 0460-statistics-1.js |
| statOne | 31956 | 17 | — | 0460-statistics-1.js |
| allSame | 31976 | 1 | — | 0460-statistics-1.js |
| statLine | 31979 | 17 | — | 0460-statistics-1.js |
| statR2 | 31999 | 9 | — | 0460-statistics-1.js |
| statModels | 32009 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32134 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32148 | 1 | — | 0460-statistics-1.js |
| notePut | 32149 | 1 | — | 0460-statistics-1.js |
| noteSum | 32150 | 1 | — | 0460-statistics-1.js |
| cellPut | 32153 | 1 | — | 0460-statistics-1.js |
| cellSum | 32154 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32155 | 21 | — | 0460-statistics-1.js |
| slipKey | 32204 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32206 | 155 | — | 0460-statistics-1.js |
| importDecode | 32378 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32396 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32417 | 7 | — | 0460-statistics-1.js |
| importParse | 32425 | 33 | — | 0460-statistics-1.js |
| importFailText | 32458 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32472 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32487 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32563 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32587 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32593 | 2 | — | 0460-statistics-1.js |
| noteWord | 32597 | 1 | — | 0460-statistics-1.js |
| noteUses | 32599 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32613 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33326 | 9 | — | 0470-statistics-2.js |
| DISTS | 33336 | 7 | — | 0470-statistics-2.js |
| distCheck | 33345 | 7 | — | 0470-statistics-2.js |
| distPdf | 33353 | 14 | — | 0470-statistics-2.js |
| distMoments | 33388 | 7 | — | 0470-statistics-2.js |
| distRange | 33395 | 8 | — | 0470-statistics-2.js |
| distExpr | 33409 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33424 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33444 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33487 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33515 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33531 | 8 | — | 0470-statistics-2.js |
| tickNum | 33539 | 1 | — | 0470-statistics-2.js |
| binStep | 33543 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33554 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33556 | 1 | — | 0470-statistics-2.js |
| statsNow | 33562 | 1 | — | 0470-statistics-2.js |
| statsWith | 33569 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33581 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33604 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33618 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34374 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34380 | 5 | — | 0470-statistics-2.js |
| unitKind | 34398 | 1 | — | 0470-statistics-2.js |
| convUnits | 34401 | 1 | — | 0470-statistics-2.js |
| unitShort | 34403 | 1 | — | 0470-statistics-2.js |
| unitName | 34405 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34407 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34408 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34410 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34412 | 4 | — | 0470-statistics-2.js |
| plainText | 34422 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34424 | 6 | — | 0470-statistics-2.js |
| currencySign | 34431 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34438 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34444 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34446 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34449 | 1 | — | 0470-statistics-2.js |
| unitParts | 34451 | 13 | — | 0470-statistics-2.js |
| unitWords | 34465 | 1 | — | 0470-statistics-2.js |
| unitFind | 34467 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34489 | 33 | — | 0470-statistics-2.js |
| openConverter | 34524 | 5 | — | 0470-statistics-2.js |
| convertPane | 34536 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34543 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35007 | 7 | — | 0480-tools-1.js |
| toolTexts | 35019 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35032 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35041 | 4 | — | 0480-tools-1.js |
| toolMoment | 35050 | 1 | — | 0480-tools-1.js |
| toolCopy | 35051 | 1 | — | 0480-tools-1.js |
| toolKeep | 35052 | 1 | — | 0480-tools-1.js |
| toolMemo | 35054 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35055 | 1 | — | 0480-tools-1.js |
| itApi | 35056 | 8 | — | 0480-tools-1.js |
| loadCAD | 35065 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35071 | 4 | — | 0480-tools-1.js |
| cadApi | 35075 | 12 | — | 0480-tools-1.js |
| openCAD | 35087 | 4 | — | 0480-tools-1.js |
| pickCad | 35093 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35118 | 8 | — | 0480-tools-1.js |
| cadArrived | 35126 | 26 | — | 0480-tools-1.js |
| loadAR | 35153 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35156 | 4 | — | 0480-tools-1.js |
| arApi | 35162 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35169 | 3 | — | 0480-tools-1.js |
| loadTech | 35175 | 4 | — | 0480-tools-1.js |
| jsonOf | 35179 | 1 | — | 0480-tools-1.js |
| techApi | 35180 | 23 | — | 0480-tools-1.js |
| openTech | 35203 | 3 | — | 0480-tools-1.js |
| openToolLine | 35207 | 1 | — | 0480-tools-1.js |
| itKindOf | 35212 | 17 | — | 0480-tools-1.js |
| itWork | 35229 | 4 | — | 0480-tools-1.js |
| itPreview | 35234 | 8 | — | 0480-tools-1.js |
| itCommit | 35243 | 13 | — | 0480-tools-1.js |
| updateItBand | 35259 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35275 | 3 | — | 0480-tools-1.js |
| useTool | 35278 | 12 | — | 0480-tools-1.js |
| toolRow | 35290 | 5 | — | 0480-tools-1.js |
| openTools | 35296 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35366 | 2 | — | 0480-tools-1.js |
| PV | 35369 | 23 | — | 0480-tools-1.js |
| PHYS | 35394 | 146 | — | 0480-tools-1.js |
| typedSig | 35542 | 8 | — | 0480-tools-1.js |
| sigRound | 35554 | 17 | — | 0480-tools-1.js |
| unitShow | 35572 | 1 | — | 0480-tools-1.js |
| supNum | 35573 | 1 | — | 0480-tools-1.js |
| unitDim | 35576 | 8 | — | 0480-tools-1.js |
| closedExpr | 35587 | 1 | — | 0480-tools-1.js |
| physValue | 35588 | 16 | — | 0480-tools-1.js |
| physParse | 35605 | 6 | — | 0480-tools-1.js |
| physAsk | 35624 | 1 | — | 0480-tools-1.js |
| physGate | 35626 | 25 | — | 0480-tools-1.js |
| physSolve | 35651 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35703 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35900 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35901 | 1 | — | 0480-tools-1.js |
| prRng | 35904 | 5 | — | 0480-tools-1.js |
| prGcd | 35909 | 1 | — | 0480-tools-1.js |
| prQ | 35910 | 1 | — | 0480-tools-1.js |
| prQtext | 35911 | 1 | — | 0480-tools-1.js |
| prPoly | 35914 | 9 | — | 0480-tools-1.js |
| prMake | 35924 | 75 | — | 0480-tools-1.js |
| prSteps | 36000 | 1 | — | 0480-tools-1.js |
| prAsk | 36001 | 6 | — | 0480-tools-1.js |
| prAnswer | 36008 | 8 | — | 0480-tools-1.js |
| prParts | 36017 | 7 | — | 0480-tools-1.js |
| prJudge | 36025 | 23 | — | 0480-tools-1.js |
| prHint | 36049 | 11 | — | 0480-tools-1.js |
| prRedo | 36060 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36061 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36062 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36066 | 2 | — | 0480-tools-1.js |
| prIsIT | 36068 | 1 | — | 0480-tools-1.js |
| prSub | 36069 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36070 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36071 | 76 | — | 0480-tools-1.js |
| prAskIT | 36147 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36173 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36185 | 18 | — | 0480-tools-1.js |
| prHintIT | 36204 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36232 | 32 | — | 0480-tools-1.js |
| itGoName | 36380 | 6 | — | 0490-tools-2.js |
| itGo | 36386 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36391 | 23 | — | 0490-tools-2.js |
| openITIndex | 36414 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36428 | 13 | — | 0490-tools-2.js |
| prPrint | 36441 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36451 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36561 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36645 | 1 | — | 0490-tools-2.js |
| cardOf | 36654 | 1 | — | 0490-tools-2.js |
| levelName | 36655 | 1 | — | 0490-tools-2.js |
| openLearn | 36656 | 31 | — | 0490-tools-2.js |
| cardGraph | 36688 | 37 | — | 0490-tools-2.js |
| cardExample | 36729 | 18 | — | 0490-tools-2.js |
| cardSection | 36747 | 1 | — | 0490-tools-2.js |
| symLearned | 36764 | 1 | — | 0490-tools-2.js |
| symDictInto | 36765 | 25 | — | 0490-tools-2.js |
| symExample | 36794 | 7 | — | 0490-tools-2.js |
| symSlider | 36802 | 28 | — | 0490-tools-2.js |
| openSymCard | 36831 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36858 | 33 | — | 0490-tools-2.js |
| openCard | 36892 | 35 | — | 0490-tools-2.js |
| autoArgs | 36928 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36929 | 27 | — | 0490-tools-2.js |
| keyWhere | 36960 | 8 | — | 0490-tools-2.js |
| howShown | 36968 | 1 | — | 0490-tools-2.js |
| howGo | 36969 | 1 | — | 0490-tools-2.js |
| howRow | 36970 | 9 | — | 0490-tools-2.js |
| cardForLine | 36980 | 24 | — | 0490-tools-2.js |
| cardKeys | 37005 | 1 | — | 0490-tools-2.js |
| cardHow | 37010 | 7 | — | 0490-tools-2.js |
| lsE | 37018 | 1 | — | 0490-tools-2.js |
| lsS | 37019 | 1 | — | 0490-tools-2.js |
| ownText | 37021 | 1 | — | 0490-tools-2.js |
| lessonFill | 37032 | 10 | — | 0490-tools-2.js |
| prHow | 37044 | 1 | — | 0490-tools-2.js |
| unitSheet | 37047 | 10 | — | 0490-tools-2.js |
| newestLine | 37060 | 1 | — | 0490-tools-2.js |
| openToolId | 37061 | 1 | — | 0490-tools-2.js |
| open3dTry | 37063 | 7 | — | 0490-tools-2.js |
| needLine | 37070 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37071 | 36 | — | 0490-tools-2.js |
| openAppCard | 37107 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37126 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37131 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37139 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37149 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37183 | 8 | — | 0500-lists.js |
| openLists | 37191 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37215 | 2 | — | 0510-result-actions.js |
| copyActs | 37217 | 1 | — | 0510-result-actions.js |
| valueSheet | 37218 | 6 | — | 0510-result-actions.js |
| resultSheet | 37232 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37245 | 7 | — | 0510-result-actions.js |
| keepResult | 37260 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37270 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37451 | 24 | — | 0520-settings.js |
| openSettings | 37475 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37684 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37726 | 1 | — | 0520-settings.js |
| updateChips | 37727 | 12 | — | 0520-settings.js |
| fitBar | 37747 | 6 | — | 0520-settings.js |
| fitEntry | 37772 | 33 | — | 0520-settings.js |
| fieldInSight | 37807 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37817 | 10 | — | 0520-settings.js |
| precisionOther | 37828 | 6 | — | 0520-settings.js |
| cycle | 37834 | 7 | — | 0520-settings.js |
| quickNow | 37845 | 1 | — | 0520-settings.js |
| quickSheet | 37846 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37868 | 6 | — | 0520-settings.js |
| saveSettings | 37879 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37897 | 5 | — | 0530-about.js |
| shareApp | 37903 | 6 | — | 0530-about.js |
| sendFeedback | 37911 | 9 | — | 0530-about.js |
| openAbout | 37920 | 53 | — | 0530-about.js |
| loadLicenses | 37974 | 10 | — | 0530-about.js |
| openLicenses | 37984 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38013 | 1 | — | 0540-pro.js |
| proPrompt | 38019 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38056 | 5 | — | 0540-pro.js |
| openTerms | 38064 | 1 | — | 0540-pro.js |
| cautionLine | 38070 | 4 | — | 0540-pro.js |
| joinSentences | 38075 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38080 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38092 | 1 | — | 0540-pro.js |
| PRO_LINE | 38094 | 24 | — | 0540-pro.js |
| PRO_INFO | 38119 | 32 | — | 0540-pro.js |
| proFeatures | 38155 | 7 | — | 0540-pro.js |
| proIco | 38185 | 6 | — | 0540-pro.js |
| freeFeatures | 38192 | 6 | — | 0540-pro.js |
| openPro | 38198 | 7 | — | 0540-pro.js |
| proStrip | 38209 | 18 | — | 0540-pro.js |
| fillPro | 38227 | 78 | — | 0540-pro.js |
| buyPro | 38305 | 4 | — | 0540-pro.js |
| restorePro | 38309 | 5 | — | 0540-pro.js |
| proChanged | 38315 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38331 | 30 | — | 0550-export.js |
| plainNumber | 38366 | 4 | — | 0550-export.js |
| clearHistImport | 38378 | 4 | histImport | 0550-export.js |
| importHistory | 38382 | 6 | histImport | 0550-export.js |
| csvContext | 38403 | 6 | — | 0550-export.js |
| readContext | 38409 | 13 | — | 0550-export.js |
| mapSnapshot | 38422 | 1 | — | 0550-export.js |
| fitFormOk | 38427 | 1 | — | 0550-export.js |
| histArith | 38428 | 1 | — | 0550-export.js |
| histValueOk | 38429 | 1 | — | 0550-export.js |
| saysExact | 38432 | 1 | — | 0550-export.js |
| keptValueOk | 38433 | 1 | — | 0550-export.js |
| histDec | 38441 | 1 | — | 0550-export.js |
| histStale | 38452 | 1 | — | 0550-export.js |
| histOwn | 38454 | 1 | — | 0550-export.js |
| histKindCell | 38455 | 1 | — | 0550-export.js |
| histValueCell | 38463 | 1 | — | 0550-export.js |
| histSolFits | 38466 | 9 | — | 0550-export.js |
| histValueFits | 38478 | 21 | — | 0550-export.js |
| histToolFromFile | 38503 | 15 | — | 0550-export.js |
| exprForm | 38522 | 1 | — | 0550-export.js |
| histKeyExpr | 38523 | 1 | — | 0550-export.js |
| histFromComma | 38525 | 7 | — | 0550-export.js |
| histFromFile | 38536 | 6 | — | 0550-export.js |
| histExprFromFile | 38545 | 4 | — | 0550-export.js |
| histMinute | 38551 | 1 | — | 0550-export.js |
| histFileSame | 38564 | 23 | — | 0550-export.js |
| histAnswerKey | 38590 | 6 | — | 0550-export.js |
| histSameLine | 38599 | 2 | — | 0550-export.js |
| renumberRead | 38605 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38620 | 6 | — | 0550-export.js |
| parseHistoryFile | 38627 | 102 | — | 0550-export.js |
| histCsvKey | 38754 | 1 | — | 0550-export.js |
| readHistoryFile | 38763 | 85 | histPinned | 0550-export.js |
| historyFileText | 38852 | 1 | — | 0550-export.js |
| exportHistory | 38855 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38879 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38884 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38892 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38902 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38908 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38917 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38935 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38965 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38988 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39000 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39011 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39052 | 7 | — | 0570-back-pause.js |
| resetKeys | 39063 | 5 | — | 0570-back-pause.js |
| resetSheet | 39068 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39093 | 12 | — | 0570-back-pause.js |
| undoReady | 39107 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39111 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39113 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39116 | 7 | — | 0570-back-pause.js |
| resetAll | 39123 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39153 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39162 | 23 | — | 0570-back-pause.js |
| defsOf | 39185 | 1 | — | 0570-back-pause.js |
| namesGone | 39187 | 10 | — | 0570-back-pause.js |
| putBackLater | 39200 | 7 | — | 0570-back-pause.js |
| lostSheet | 39209 | 10 | — | 0570-back-pause.js |
| resetUndo | 39219 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39280 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39289 | 4 | — | 0570-back-pause.js |
| plainObj | 39293 | 1 | — | 0570-back-pause.js |
| keptInner | 39295 | 1 | — | 0570-back-pause.js |
| nameOk | 39297 | 1 | — | 0570-back-pause.js |
| textOk | 39298 | 1 | — | 0570-back-pause.js |
| defVarOk | 39299 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39300 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39303 | 2 | — | 0570-back-pause.js |
| backupValue | 39306 | 57 | — | 0570-back-pause.js |
| backupCheck | 39366 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39415 | 4 | — | 0570-back-pause.js |
| utf8Size | 39440 | 10 | — | 0570-back-pause.js |
| megabytes | 39450 | 1 | — | 0570-back-pause.js |
| groupedInt | 39451 | 1 | — | 0570-back-pause.js |
| backupOver | 39453 | 35 | — | 0570-back-pause.js |
| backupData | 39489 | 24 | — | 0570-back-pause.js |
| backupExport | 39513 | 31 | — | 0570-back-pause.js |
| backupSaved | 39545 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39559 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39577 | 13 | — | 0570-back-pause.js |
| backupArrived | 39591 | 7 | — | 0570-back-pause.js |
| backupSheet | 39599 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39629 | 1 | — | 0570-back-pause.js |
| defineEach | 39631 | 13 | — | 0570-back-pause.js |
| backupApply | 39644 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39695 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39696 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39729 | 3 | — | 0580-boot.js |
| activeSkin | 39732 | 1 | — | 0580-boot.js |
| skinFace | 39734 | 6 | — | 0580-boot.js |
| openSettingAt | 39741 | 8 | — | 0580-boot.js |
| openThemes | 39750 | 5 | — | 0580-boot.js |
| closeSkinTip | 39760 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39761 | 21 | skinTip | 0580-boot.js |
| tellBars | 39785 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39795 | 7 | — | 0580-boot.js |
| addKeyHint | 39803 | 4 | — | 0580-boot.js |
| syncKeyHints | 39807 | 6 | — | 0580-boot.js |
| fitKeyHints | 39815 | 13 | — | 0580-boot.js |
| applyTheme | 39829 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39860 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39885 | 18 | — | 0580-boot.js |
| chooseLanguage | 39906 | 5 | — | 0580-boot.js |
| langAutoLabel | 39912 | 5 | — | 0580-boot.js |
| langAutoNote | 39917 | 1 | — | 0580-boot.js |
| setLanguage | 39918 | 27 | — | 0580-boot.js |
| laterScript | 39974 | 23 | — | 0580-boot.js |
| holdTaps | 39999 | 18 | — | 0580-boot.js |
| readKatex | 40018 | 19 | — | 0580-boot.js |
| wordsMoved | 40041 | 7 | — | 0580-boot.js |
| afterStart | 40048 | 1 | — | 0580-boot.js |
| boot | 40049 | 38 | — | 0580-boot.js |
| startEngine | 40089 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40091 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40138 | 7 | — | 0580-boot.js |
